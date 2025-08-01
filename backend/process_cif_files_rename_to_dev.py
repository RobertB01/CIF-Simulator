"""
Create xml and class files for specifcation and rename it to dev (so it shows for the latest button in the specifcation selector).
  
Usage:
  Drag one or more files onto this script.
"""
import os
import subprocess
import sys
import shutil
import re

OUTPUT_DIR = "../data/tests"
BIN_DIR = "C:/Users/rober/Downloads/eclipse-escet-v8.0-win32.win32.x86_64/eclipse-escet-v8.0/bin" #change according to CIF download location

os.makedirs(OUTPUT_DIR, exist_ok=True)

def sanitize_name(name):
    return "dev"

def extract_event_names_sorted(class_file_path):
    event_names = []
    if os.path.exists(class_file_path):
        with open(class_file_path, "r", encoding="utf-8") as file:
            content = file.read()
            matches = re.findall(
                r'/\*\*.*?event\s+"(.*?)".*?\*/\s+execEdge\d+\(\)',
                content, 
                re.DOTALL
            )
            event_names = matches
    return event_names

def process_file(file_path):
    file_path = os.path.abspath(file_path)

    base_name = os.path.splitext(os.path.basename(file_path))[0]
    sanitized_name = sanitize_name(base_name)
    print(f"Processing: {file_path} (Sanitized name: {sanitized_name})")

    cifcodegen_path = os.path.normpath(os.path.join(BIN_DIR, "cifcodegen.cmd"))
    cif2cif_path = os.path.normpath(os.path.join(BIN_DIR, "cif2cif.cmd"))

    transformed_file = os.path.join(OUTPUT_DIR, f"{sanitized_name}_transformed.cif")
    try:
        subprocess.run(
            [cif2cif_path, file_path, "--transformations=elim-comp-def-inst", "-o", transformed_file],
            check=True
        )
    except FileNotFoundError:
        print(f"Error cif2cif not found")
        return
    except subprocess.CalledProcessError as e:
        print(f"Error running cif2cif : {e.stderr}")
        return

    try:
        subprocess.run(
            [cifcodegen_path, transformed_file, "--target-language=javascript", "--code-prefix=spec"],
            check=True
        )
    except FileNotFoundError:
        print(f"Error cifcodegen not found")
    except subprocess.CalledProcessError as e:
        print(f"Error running cifcodegen: {e.stderr}")

    spec_utils_path = os.path.abspath("spec_utils.js")
    if os.path.exists(spec_utils_path):
        os.remove(spec_utils_path)
    else:
        print(f"_utils.js file not found. Skipping.")

    spec_class_original = "spec_class.js"
    spec_class_path = os.path.abspath(f"{sanitized_name}_class.js")
    if os.path.exists(spec_class_original):
        os.rename(spec_class_original, spec_class_path)
    else:
        print(f"{spec_class_original} not found. Skipping.")

    if os.path.exists(spec_class_path):
        destination = os.path.join(OUTPUT_DIR, f"{sanitized_name}_class.js")
        shutil.move(spec_class_path, destination)
    else:
        print(f"{sanitized_name}_class.js file not found. Skipping.")

    event_names = extract_event_names_sorted(os.path.join(OUTPUT_DIR, f"{sanitized_name}_class.js"))

    output_file = os.path.join(OUTPUT_DIR, f"{sanitized_name}.cifx")
    try:
        subprocess.run(
            [cif2cif_path, transformed_file, "-o", os.path.normpath(output_file)],
            check=True
        )
    except subprocess.CalledProcessError as e:
        print(f"Error cif2cif: {e.stderr}")

    if os.path.exists(output_file):
        with open(output_file, "r", encoding="utf-8") as cifx_file:
            xml_content = cifx_file.read()

        js_file_path = os.path.join(OUTPUT_DIR, f"{sanitized_name}.js")
        with open(js_file_path, "w", encoding="utf-8") as js_file:
            js_file.write(f"const xml_{sanitized_name} = `{xml_content}`;\n")
            js_file.write(f"const eventMap = {event_names};\n")

def main():
    for file_path in sys.argv[1:]:
        if os.path.isfile(file_path):
            process_file(file_path)
        else:
            print(f"Not a valid file: {file_path}")

if __name__ == "__main__":
    main()
