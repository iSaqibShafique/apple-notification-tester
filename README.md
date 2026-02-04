# 🍎 Apple App Store Server Notifications Tester

A simple, secure Node.js script to test Apple App Store Server Notifications (V2) using the App Store Connect API. This tool helps you request a test notification to verify your server endpoint configuration.

## 🚀 Features

- **Secure**: Uses environment variables to protect sensitive credentials.
- **Easy Config**: Simple `.env` file configuration.
- **Sandbox Ready**: Defaults to Sandbox environment for safe testing.
- **JWT Handling**: Automatically generates the required JWT with the correct header and payload.

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later recommended)
- An Apple Developer Account with access to App Store Connect.
- A Private Key (`.p8`) created in Users and Access > Keys.
- Your Issuer ID, Key ID, and Bundle ID.

## 🛠️ Installation

1.  **Clone the repository** (or download the source code):

    ```bash
    git clone https://github.com/yourusername/apple-notification-tester.git
    cd apple-notification-tester
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

## ⚙️ Configuration

1.  **Create a `.env` file**:
    Copy the example configuration to a new file named `.env`:

    ```bash
    # Create .env from template (if provided) or manually create it
    touch .env
    ```

2.  **Add your credentials**:
    Open `.env` and fill in your details:

    ```env
    # Your App Store Connect Issuer ID
    ISSUER_ID=your-issuer-id-here

    # Your Key ID for the Private Key
    KEY_ID=your-key-id-here

    # Your App's Bundle ID (e.g., com.example.app)
    BUNDLE_ID=your-bundle-id

    # Path to your .p8 Private Key file (default is ./AuthKey.p8)
    PRIVATE_KEY_PATH=./AuthKey_XXXXXXXXXX.p8

    # Set to true for Sandbox (default), false for Production
    IS_SANDBOX=true
    ```

3.  **Add your Private Key**:
    Place your `.p8` file in the project root directory and ensure the filename matches what you set in `PRIVATE_KEY_PATH`.

    > **⚠️ SECURITY WARNING**: Never commit your `.env` file or `.p8` key files to version control! The `.gitignore` file in this repo is configured to exclude them.

## 🏃 Usage

Run the script to send a test notification:

```bash
npm start
```

OR

```bash
node test_notification.js
```

### Expected Output

If successful, you will see:

```text
Generated JWT: eyJhbGciOiJ...
Sending test notification to Sandbox API...
✅ Test notification sent successfully!
Response: {
  "testNotificationToken": "..."
}
```

## 🐞 Troubleshooting

- **Error: Private key file not found**: Check that your `.p8` file is in the correct folder and the `PRIVATE_KEY_PATH` in `.env` matches the filename.
- **Error: Missing required environment variables**: Ensure your `.env` file exists and has values for `ISSUER_ID`, `KEY_ID`, and `BUNDLE_ID`.
- **401 Unauthorized**: Check if your Issuer ID, Key ID, or Bundle ID are correct. Also ensure your Private Key is valid and active in App Store Connect.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
