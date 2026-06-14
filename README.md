# PrConnect - Press Release Management System

### Student Information
- **Student Name:** [Abdul Rafay]
- **Roll Number:** [F24BDOCS1M01295]
- **Course:** Web Technologies (SP26 Capstone Project)

---

## Project Description
**PrConnect** is an interactive single-page web management platform built for companies to submit, cross-examine, and publish promotional Press Release alerts. The architecture leverages vanilla JavaScript on the frontend and targets an automated local `json-server` deployment to mock full RESTful CRUD execution flows securely.

## Main Key Features Developed
- **Asynchronous Data Rendering (GET):** Dynamically updates and loads real-time context data feeds from custom data indices without crashing layouts.
- **Dynamic Resource Filters:** Users can instantly isolate items matching selected categories through selective input listeners.
- **Comprehensive Front Validation (POST):** Prevents broken data payloads from mutating datasets via strict required fields controls.
- **Admin System Dashboard Statistics:** Instantly outputs calculated metadata analytics (Total counts, Active states, Processing states).
- **Inline Resource Editor (PUT):** Loads individual target indexes dynamically inside decoupled admin workflows to complete resource overrides.
- **Protected Actions Confirmation (DELETE):** Protects persistence layers by running native modal interception verifications before applying deletions.

## Execution Requirements & Startup Guide
Ensure you have **Node.js** installed on your workstation environment before initialization.

1. **Unzip Target Deliverable:** Extract archive folder contents completely.
2. **Boot Mock Database System Layer:** Open up your choice operating terminal terminal pointed directly at the root workspace scope, then fire up the tracking server using the instruction command block below:
```bash
   npx json-server --watch db.json