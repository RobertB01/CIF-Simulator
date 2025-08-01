# Interactive Visualization for CIF Simulations
[![TU/e](https://img.shields.io/badge/TU%2Fe-Master's%20Thesis-blue)](https://www.tue.nl/)

This repository contains the implementation and supporting code for the master's thesis **"Interactive Visualization for CIF Simulations"** (Eindhoven University of Technology, July 2025).

## Thesis

For the complete motivation, decisions, user study, and evaluation, see the full thesis:
**[Interactive Visualization for CIF Simulations (July 2025)](thesis/Master_Thesis.pdf)**

## Features

- **Node-link graphs**: Renders CIF automata as node-link diagrams (using Vis.js) with clickable edges and nodes that can be dragged
- **Event Evaluation**: Overlay with evaluation of transition guards with synchronization between automata taken into account
- **Restriction Overlay**: Overlay that shows the restriction list.
- **Interactive Browser UI**: Simulator with intuitive controls and overlay toggles
- **Scalable Layouts**: Small/medium/large layout strategies

## Getting Started

### Prerequisites

This is a static JavaScript/HTML prototype requiring only:
- A modern web browser
- CIF (Eclipse) installed for adding specifications to the list of parsed specification

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/RobertB01/CIF-Simulator
   cd CIF-Simulator
   ```

2. **Open the application**
   Navigate to frontend/index.html and open in the browser

### Project Structure

```
.
├── assets/
├── backend/
│   ├── preprocess_move_supervisor_invariants_into_sup.py
│   ├── process_cif_files_rename_to_dev.py
│   ├── process_cif_files_to_benchmarks.py
│   ├── process_cif_files_to_example.py
│   └── process_cif_files_to_test.py
├── data/
│   ├── benchmarks/
│   ├── examples/
│   ├── rijkswaterstaat/
│   ├── tests/
│   └── usersurvey/
├── docs/
├── frontend/
│   ├── automata-layout-config.js  # Layout parameter tuning
│   ├── complextrace.js           # Trace construction and changes
│   ├── guardevaluator.js         # Guard overlay logic and evaluation
│   ├── index.html               # Main application
│   ├── initialnodeoverlay.js    # Initial node overlay (dot-arrow)
│   ├── multi-graph.js           # Graph rendering
│   ├── parsertest.html          # Parser testing
│   ├── style.css               # Main style
│   ├── supervisoroverlay.js    # Supervisor overlay functionality
│   ├── trace-style.css         # Trace overlay specific styling
│   └── tree-structure.js    
├── libs/
│   ├── vis-data.min.js     
│   ├── vis-network.min.css   
│   └── vis-network.min.js   
├── old/                        # old code
├── tests/                      # Test files
├── thesis/                     # Thesis document
└── readme.md                   # This
```

## Using the Simulator

1. **Load a Model**: Select from preconfigured CIF models in the UI (benchmarks, examples, or user study models)
2. **Configure Overlays**: TODO: write explanation
3. **Simulate**: Step through events manually or use the random executor
4. **Analyze**: Observe location changes, event availability, guard evaluation, and synchronization
