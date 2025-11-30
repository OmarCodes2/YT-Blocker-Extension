#!/usr/bin/env python3
"""
Generate simple icons for YouTube Minimal extension
Creates PNG icons with a solid red background
"""

try:
    from PIL import Image
except ImportError:
    print("PIL/Pillow not installed. Installing...")
    import subprocess
    import sys
    subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
    from PIL import Image

def create_icon(size):
    """Create a simple solid red icon"""
    # Create image with solid red background
    img = Image.new('RGB', (size, size), (255, 0, 0))  # YouTube red
    return img

# Generate icons
sizes = [16, 48, 128]
for size in sizes:
    icon = create_icon(size)
    filename = f"icon{size}.png"
    icon.save(filename, 'PNG')
    print(f"Created {filename} ({size}x{size})")

print("\nAll icons created successfully!")

