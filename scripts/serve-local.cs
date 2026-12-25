using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

// The Windows launcher serves only the prebuilt files on the loopback interface.
public sealed class PhyiteLocalServer : IDisposable
{
    private static readonly Dictionary<string, string> MimeTypes = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
    {
        { ".html", "text/html; charset=utf-8" }, { ".css", "text/css; charset=utf-8" },
        { ".js", "text/javascript; charset=utf-8" }, { ".json", "application/json" },
        { ".webmanifest", "application/manifest+json" }, { ".xml", "application/xml" },
        { ".txt", "text/plain; charset=utf-8" }, { ".svg", "image/svg+xml" },
        { ".woff2", "font/woff2" }, { ".woff", "font/woff" }, { ".ttf", "font/ttf" },
        { ".ico", "image/x-icon" }, { ".png", "image/png" }, { ".jpg", "image/jpeg" },
        { ".jpeg", "image/jpeg" }, { ".gif", "image/gif" }, { ".webp", "image/webp" },
        { ".glb", "model/gltf-binary" },
        { ".avif", "image/avif" }
    };

    private readonly string root;
    private readonly HashSet<string> routes = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
    {
        "/", "/discover/geology", "/discover/space/solar-system", "/discover/space/solar-system/viewer"
    };
    private TcpListener listener;
    private string host;
    private volatile bool homeServed;
    public bool HomeServed { get { return homeServed; } }

    public PhyiteLocalServer(string dist, string[] sitemapRoutes)
    {
        root = Path.GetFullPath(dist).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        routes.UnionWith(sitemapRoutes);
    }

    public string Start()
    {
        try { Listen(3000); }
        catch (SocketException) { Listen(0); }
        host = "127.0.0.1:" + ((IPEndPoint)listener.LocalEndpoint).Port;
        Task.Run(() => AcceptClients());
        return "http://" + host;
    }

    private void Listen(int port)
    {
        listener = new TcpListener(IPAddress.Loopback, port) { ExclusiveAddressUse = true };
        listener.Start();
    }

    private async Task AcceptClients()
    {
        try
        {
            while (true)
            {
                TcpClient client = await listener.AcceptTcpClientAsync();
                ThreadPool.QueueUserWorkItem(_ => Serve(client));
            }
        }
        catch (ObjectDisposedException) { }
        catch (SocketException) { }
    }

    private void Serve(TcpClient client)
    {
        using (client)
        {
            client.ReceiveTimeout = 2000;
            client.SendTimeout = 5000;
            try { Respond(client.GetStream()); }
            catch (IOException) { } // A browser may close a speculative or canceled connection.
            catch (UnauthorizedAccessException) { }
        }
    }

    private void Respond(NetworkStream stream)
    {
        var buffer = new byte[16384];
        int length = 0;
        uint tail = 0;
        using (var input = new BufferedStream(stream))
        {
            while (length < buffer.Length && tail != 0x0d0a0d0a)
            {
                int next = input.ReadByte();
                if (next < 0) return;
                buffer[length++] = (byte)next;
                tail = (tail << 8) | (uint)next;
            }
            if (tail != 0x0d0a0d0a) return;

            string[] lines = Encoding.ASCII.GetString(buffer, 0, length).Split(new[] { "\r\n" }, StringSplitOptions.None);
            string[] request = lines[0].Split(' ');
            if (request.Length != 3) return;
            if (Array.Find(lines, line => line.StartsWith("Host:", StringComparison.OrdinalIgnoreCase)
                && line.Substring(5).Trim() == host) == null)
            {
                WriteResponse(stream, "400 Bad Request", null, false, "");
                return;
            }
            bool head = request[0] == "HEAD";
            if (!head && request[0] != "GET")
            {
                WriteResponse(stream, "405 Method Not Allowed", null, false, "Allow: GET, HEAD\r\n");
                return;
            }

            string path = Uri.UnescapeDataString(request[1].Split('?')[0]);
            if (!path.StartsWith("/", StringComparison.Ordinal) || path.Length > 1024 ||
                path.IndexOfAny(Path.GetInvalidPathChars()) >= 0 || path.Contains("\\") || path.Contains(":") ||
                Array.Exists(path.Split('/'), part => part.StartsWith(".", StringComparison.Ordinal) ||
                    part.EndsWith(".", StringComparison.Ordinal) || part.EndsWith(" ", StringComparison.Ordinal)))
            {
                WriteResponse(stream, "404 Not Found", null, head, "");
                return;
            }

            string file = Path.Combine(root, path.TrimStart('/').Replace('/', Path.DirectorySeparatorChar));
            string status = "200 OK";
            if (!File.Exists(file))
            {
                string route = path.TrimEnd('/');
                bool isAsset = Path.HasExtension(path) || path.StartsWith("/assets/", StringComparison.OrdinalIgnoreCase);
                if (route != "" && !routes.Contains(route)) status = "404 Not Found";
                file = isAsset ? null : Path.Combine(root, "index.html");
                if (isAsset) status = "404 Not Found";
            }
            bool immutable = status == "200 OK" && (path.StartsWith("/assets/", StringComparison.OrdinalIgnoreCase) ||
                (path.StartsWith("/fonts/", StringComparison.OrdinalIgnoreCase) && path.EndsWith(".woff2", StringComparison.OrdinalIgnoreCase)));
            WriteResponse(stream, status, file, head, SecurityPolicy(path), immutable);
            if (!head && path == "/") homeServed = true;
        }
    }

    private static string SecurityPolicy(string path)
    {
        if (path.Equals("/simulations/solar-system.html", StringComparison.OrdinalIgnoreCase))
            return "Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'\r\n";

        if (path.StartsWith("/animations/", StringComparison.OrdinalIgnoreCase))
            return "Content-Security-Policy: default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'self'\r\n";

        return "Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'self'\r\n";
    }

    private static void WriteResponse(Stream stream, string status, string file, bool head, string extraHeaders, bool immutable = false)
    {
        using (FileStream body = file == null ? null : File.OpenRead(file))
        {
            string contentType;
            if (file == null || !MimeTypes.TryGetValue(Path.GetExtension(file), out contentType))
                contentType = "application/octet-stream";
            string cacheControl = immutable ? "public, max-age=31536000, immutable" : "no-cache";
            string headers = "HTTP/1.1 " + status + "\r\nConnection: close\r\nCache-Control: " + cacheControl + "\r\n" +
                "X-Content-Type-Options: nosniff\r\nX-Frame-Options: SAMEORIGIN\r\n" +
                "Content-Type: " + contentType + "\r\nContent-Length: " + (body == null ? 0 : body.Length) +
                "\r\n" + extraHeaders + "\r\n";
            byte[] bytes = Encoding.ASCII.GetBytes(headers);
            stream.Write(bytes, 0, bytes.Length);
            if (body != null && !head) body.CopyTo(stream);
        }
    }

    public void Dispose()
    {
        if (listener != null) listener.Stop();
    }
}
