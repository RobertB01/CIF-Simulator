"""
Process cif files: generates js and .cifx outputs, moves files, and creates sorted event names.
"""

import os
import subprocess
import sys
import shutil
import re

OUTPUT_DIR = "../data/benchmarks"
BIN_DIR = "C:/Users/rober/Downloads/eclipse-escet-v5.0-win32.win32.x86_64/eclipse-escet-v5.0/bin" #change according to CIF download location

os.makedirs(OUTPUT_DIR, exist_ok=True)

def sanitize_name(name):
    return name.replace(".", "_")

def extract_event_names_sorted(class_file_path):
    if not os.path.exists(class_file_path):
        return []
    with open(class_file_path, "r", encoding="utf-8") as f:
        content = f.read()
    return re.findall(r'/\*\*.*?event\s+"(.*?)".*?\*/\s+execEdge\d+\(\)', content, re.DOTALL)

def process_file(file_path):
    file_path = os.path.abspath(file_path)
    if not file_path.endswith(".cif"):
        return

    base_name = os.path.splitext(os.path.basename(file_path))[0]
    sanitized_name = sanitize_name(base_name)

    cifcodegen_path = os.path.normpath(os.path.join(BIN_DIR, "cifcodegen.cmd"))
    cif2cif_path = os.path.normpath(os.path.join(BIN_DIR, "cif2cif.cmd"))

    try:
        subprocess.run(
            [cifcodegen_path, file_path, "--target-language=javascript", "--code-prefix=spec"],
            check=True
        )
    except FileNotFoundError:
        sys.stderr.write(f"cifcodegen not found at {cifcodegen_path}\n")
        return
    except subprocess.CalledProcessError as e:
        sys.stderr.write(f"cifcodegen failed: {e}\n")
        return

    spec_utils_path = os.path.abspath("spec_utils.js")
    if os.path.exists(spec_utils_path):
        try:
            os.remove(spec_utils_path)
        except Exception:
            pass

    try:
        os.rename("spec_class.js", f"{sanitized_name}_class.js")
    except FileNotFoundError:
        sys.stderr.write("spec_class.js not found\n")
        return
    except Exception as e:
        sys.stderr.write(f"rename failed: {e}\n")
        return

    class_src = os.path.abspath(f"{sanitized_name}_class.js")
    if os.path.exists(class_src):
        try:
            shutil.move(class_src, os.path.join(OUTPUT_DIR, f"{sanitized_name}_class.js"))
        except Exception as e:
            sys.stderr.write(f"moving class file failed: {e}\n")
    else:
        sys.stderr.write(f"{sanitized_name}_class.js missing after rename\n")

    event_names = extract_event_names_sorted(os.path.join(OUTPUT_DIR, f"{sanitized_name}_class.js"))

    output_file = os.path.join(OUTPUT_DIR, f"{sanitized_name}.cifx")
    try:
        subprocess.run(
            [cif2cif_path, file_path, "-o", os.path.normpath(output_file)],
            check=True
        )
    except FileNotFoundError:
        sys.stderr.write(f"cif2cif not found at {cif2cif_path}\n")
        return
    except subprocess.CalledProcessError as e:
        sys.stderr.write(f"cif2cif failed: {e}\n")
        return

    if os.path.exists(output_file):
        with open(output_file, "r", encoding="utf-8") as cifx_file:
            xml_content = cifx_file.read()
        js_file_path = os.path.join(OUTPUT_DIR, f"{sanitized_name}.js")
        try:
            with open(js_file_path, "w", encoding="utf-8") as js_file:
                js_file.write(f"const xml_{sanitized_name} = `{xml_content}`;\n")
                js_file.write(f"const eventMap = {event_names};\n")
        except Exception as e:
            sys.stderr.write(f"writing js file failed: {e}\n")

def main():
    for file_path in sys.argv[1:]:
        if os.path.isfile(file_path):
            process_file(file_path)
        else:
            sys.stderr.write(f"invalid file: {file_path}\n")

if __name__ == "__main__":
    main()