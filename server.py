import http.server
import socketserver
import json
import os
import uuid
import subprocess
import threading
import re
from urllib.parse import urlparse, parse_qs

PORT = 8080
DATA_FILE = 'data.json'

# Initialize data.json if it doesn't exist
if not os.path.exists(DATA_FILE):
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump([], f)

def read_data():
    with open(DATA_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def write_data(data):
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=4)

class MyHttpRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed_path = urlparse(self.path)
        
        if parsed_path.path == '/api/stats':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            data = read_data()
            self.wfile.write(json.dumps(data, ensure_ascii=False).encode('utf-8'))
            return
            
        if parsed_path.path == '/api/check_reply':
            query = parse_qs(parsed_path.query)
            code = query.get('code', [''])[0]
            
            data = read_data()
            for entry in data:
                if entry.get('code') == code:
                    self.send_response(200)
                    self.send_header('Content-type', 'application/json')
                    self.end_headers()
                    response = {
                        "status": "success", 
                        "reply": entry.get('admin_reply', None),
                        "worry": entry.get('worry', None)
                    }
                    self.wfile.write(json.dumps(response).encode('utf-8'))
                    return
                    
            self.send_response(404)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            response = {"status": "error", "message": "해당 코드를 찾을 수 없습니다."}
            self.wfile.write(json.dumps(response).encode('utf-8'))
            return

        return http.server.SimpleHTTPRequestHandler.do_GET(self)

    def do_POST(self):
        parsed_path = urlparse(self.path)
        
        if parsed_path.path == '/api/submit':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                new_entry = json.loads(post_data.decode('utf-8'))
                
                # Assign a short unique code for this submission
                code = str(uuid.uuid4())[:4].upper()
                new_entry['code'] = code
                new_entry['admin_reply'] = None
                
                data = read_data()
                data.append(new_entry)
                write_data(data)
                    
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                response = {"status": "success", "code": code}
                self.wfile.write(json.dumps(response).encode('utf-8'))
            except Exception as e:
                self.send_response(400)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                response = {"status": "error", "message": str(e)}
                self.wfile.write(json.dumps(response).encode('utf-8'))
            return
            
        if parsed_path.path == '/api/reply':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                payload = json.loads(post_data.decode('utf-8'))
                code = payload.get('code')
                reply_text = payload.get('reply')
                
                data = read_data()
                found = False
                for entry in data:
                    if entry.get('code') == code:
                        entry['admin_reply'] = reply_text
                        found = True
                        break
                        
                if found:
                    write_data(data)
                    self.send_response(200)
                    self.send_header('Content-type', 'application/json')
                    self.end_headers()
                    response = {"status": "success"}
                    self.wfile.write(json.dumps(response).encode('utf-8'))
                else:
                    self.send_response(404)
                    self.send_header('Content-type', 'application/json')
                    self.end_headers()
                    response = {"status": "error", "message": "Code not found"}
                    self.wfile.write(json.dumps(response).encode('utf-8'))
            except Exception as e:
                self.send_response(400)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                response = {"status": "error", "message": str(e)}
                self.wfile.write(json.dumps(response).encode('utf-8'))
            return
            
        self.send_response(404)
        self.end_headers()

Handler = MyHttpRequestHandler

def start_tunnel():
    """Open an SSH tunnel to localhost.run to generate a public URL."""
    print("\n[INFO] Generating public link... (please wait ~10 seconds)")
    try:
        proc = subprocess.Popen(
            ["ssh", "-o", "StrictHostKeyChecking=accept-new",
             "-o", "ServerAliveInterval=30",
             "-R", f"80:localhost:{PORT}",
             "nokey@localhost.run"],
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True
        )
        for line in proc.stdout:
            match = re.search(r'https://[\w\-]+\.lhr\.life', line)
            if match:
                url = match.group(0)
                print("\n" + "="*55)
                print("[SUCCESS] Public link ready!")
                print(f"  URL   : {url}")
                print(f"  ADMIN : {url}/#admin")
                print("="*55)
                print("Share this link - anyone can access from any device!\n")
    except FileNotFoundError:
        print("[WARNING] SSH not found. Cannot create public link.")
        print(f"   Local access only: http://localhost:{PORT}")
    except Exception as e:
        print(f"[ERROR] Tunnel error: {e}")

try:
    from http.server import ThreadingHTTPServer
    ServerClass = ThreadingHTTPServer
except ImportError:
    ServerClass = socketserver.TCPServer

# SSH 터널을 별도 스레드로 백그라운드 실행
tunnel_thread = threading.Thread(target=start_tunnel, daemon=True)
tunnel_thread.start()

with ServerClass(("", PORT), Handler) as httpd:
    print(f"[OK] Local server running: http://localhost:{PORT}")
    httpd.serve_forever()
