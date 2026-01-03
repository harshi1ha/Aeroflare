# Fixing "Command Not Found" Errors on Windows

If you see errors like `'docker' is not recognized` or `'python' is not recognized`, follow these steps to fix your system path.

## 1. Verify Installation
First, make sure the tools are actually installed, not just downloaded as installers.
-   **Docker**: Look for "Docker Desktop" in your Start Menu and launch it. **It must be running** in the system tray (bottom right, whale icon).
-   **Python**: Look for "Python" in "Add or remove programs".

## 2. Add to PATH (The Fix)
If they are installed but not working in PowerShell, you need to add them to your System PATH.

1.  Press **Windows Key**, type **"env"**, and select **"Edit the system environment variables"**.
2.  Click the **"Environment Variables..."** button at the bottom right.
3.  In the **"System variables"** section (bottom box), find the row named **"Path"** and select it.
4.  Click **"Edit..."**.
5.  Click **"New"** and add the full path to where you installed the tools. 
    -   *Common Docker Path*: `C:\Program Files\Docker\Docker\resources\bin`
    -   *Common Python Path*: `C:\Users\Harshi\AppData\Local\Programs\Python\Python311\` (or similar version)
    -   *Common Python Scripts*: `C:\Users\Harshi\AppData\Local\Programs\Python\Python311\Scripts\`
6.  Click **OK** on all windows.

## 3. IMPORTANT: Restart Terminal
Closing the window is not enough.
1.  **Close all PowerShell/VS Code windows.**
2.  Open a fresh PowerShell.
3.  Try `docker --version` again.

## 4. Alternative: Use Full Paths
If you know where `python.exe` is, you can run it directly by typing the full path:
```powershell
& "C:\Path\To\python.exe" backend/main.py
```
