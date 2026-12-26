set windows-shell := ["powershell.exe", "-NoProfile", "-Command"]

# list recipes
default:
    @just --list

# serve docs at http://localhost:8000
# python3 on this tree. If the machine only has python, run:
# python -m http.server 8000 --directory docs
docs:
    python3 -m http.server 8000 --directory docs
