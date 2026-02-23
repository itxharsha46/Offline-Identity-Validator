
# DocIntegral - Strictly Offline ID Validator

This project is built for high-security environments where documents must be verified without any internet connection.

## 🛡️ Privacy Guarantee
- **No API Keys**: No Gemini, OpenAI, or Cloud services used.
- **Local OCR**: All text extraction happens via the .NET 8 Tesseract Engine.
- **No Cloud Sync**: Data never leaves the host machine.

## 🚀 Setup (Offline Ready)

### 1. Prerequisite
Ensure the **.NET 8.0 SDK** is installed on the host.

### 2. Run the Engine (Backend)
```bash
dotnet run
```
Starts the local verification server on `http://127.0.0.1:5000`.

### 3. Run the Interface (Frontend)
```bash
npm install
npm run dev
```
Open `http://localhost:3000`. The blue status badge will indicate "ONLINE" if it connects to the local .NET engine.

## 📋 Supported IDs
- **PAN Card**: Validates 10-digit alphanumeric pattern.
- **Aadhaar**: Validates 12-digit UID pattern.
- **Passport**: Validates Indian passport ID format.
- **Voter ID**: Validates EPIC identification format.
- **Bank Passbook**: Validates via IFSC and Account markers.
