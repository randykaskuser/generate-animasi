# Legacy wrapper for key-chroma-green.py, delegates to key-chroma.py --color green
import os
import subprocess
import sys

script_dir = os.path.dirname(os.path.abspath(__file__))
key_chroma_path = os.path.join(script_dir, "key-chroma.py")

args = [sys.executable, key_chroma_path] + sys.argv[1:] + ["--color", "green"]
sys.exit(subprocess.call(args))
