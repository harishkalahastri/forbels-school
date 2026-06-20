import os
import requests
import zipfile
import io

node_zip_url = "https://nodejs.org/dist/v20.11.1/node-v20.11.1-win-x64.zip"
target_dir = "d:\\school\\node"

print(f"Downloading Node.js portable from {node_zip_url}...")
response = requests.get(node_zip_url, stream=True)

if response.status_code == 200:
    print("Download completed! Extracting archive...")
    zip_file = zipfile.ZipFile(io.BytesIO(response.content))
    zip_file.extractall("d:\\school\\temp_node")
    print("Extraction completed!")
    
    # Move the files from temp_node/node-v20.11.1-win-x64 to target_dir
    extracted_folder_name = "node-v20.11.1-win-x64"
    src_path = os.path.join("d:\\school\\temp_node", extracted_folder_name)
    
    if not os.path.exists(target_dir):
        os.makedirs(target_dir)
        
    for item in os.listdir(src_path):
        s = os.path.join(src_path, item)
        d = os.path.join(target_dir, item)
        if os.path.isdir(s):
            # rename folder
            os.rename(s, d)
        else:
            os.rename(s, d)
            
    # Clean up temp folder
    try:
        os.rmdir(src_path)
        os.rmdir("d:\\school\\temp_node")
    except Exception as e:
        print(f"Cleanup warning: {e}")
        
    print(f"Node.js successfully configured at: {target_dir}")
    print("Checking node version...")
    node_exe = os.path.join(target_dir, "node.exe")
    os.system(f'"{node_exe}" -v')
else:
    print(f"Failed to download Node.js: status code {response.status_code}")
