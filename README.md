# HCI Gesture-Based Touchless Public Kiosk System

A touchless public kiosk system for urban navigation that enables users to interact with an interactive map of New York City entirely through hand gestures and voice commands.

## Setup

1. **Get a Mapbox access token:**
   - Sign up at [mapbox.com](https://www.mapbox.com/)
   - Get your access token from [account.mapbox.com/access-tokens/](https://account.mapbox.com/access-tokens/)

2. **Add your Mapbox token:**
   - Open `script.js`
   - Replace the `mapboxgl.accessToken` value on line 3 with your actual token

3. **Start a local server:**
   ```bash
   python3 -m http.server 8000
   ```

4. **Open the application:**
   - Navigate to `http://localhost:8000` in your browser
   - Allow camera and microphone permissions when prompted
   - The map will load centered on NYC City Hall
   
   **Note:** A local server is required due to CORS restrictions when loading external scripts. Use Chrome or Edge browser for best results.


## Project Structure

```
hci/
├── index.html          # Main HTML file with UI structure
├── styles.css          # CSS styles for map, UI elements, and overlays
├── script.js           # Main application logic:
│                       #   - Map initialization and configuration
│                       #   - MediaPipe gesture recognition
│                       #   - Voice command processing
│                       #   - Route calculation and display
│                       #   - QR code generation
│                       #   - Evaluation data logging
└── README.md           # This file
```

## Gesture Commands

The system recognizes six distinct hand gestures:

1. **Pointer (1 finger extended)**
   - Controls cursor on the map
   - Hover over a location for 1 second to lock (dwell-to-lock)
   - Cursor turns red when locked

2. **Pinch (thumb + index finger)**
   - Confirms selection of locked location
   - Calculates and displays walking route from kiosk to destination
   - Automatically fits map to show full route

3. **Pan Gesture (2 fingers extended)**
   - Pans the map in the direction of hand movement
   - 250ms priming delay to prevent accidental panning
   - Map moves opposite to hand movement (intuitive control)

4. **Fist (all fingers closed)**
   - Zooms the map
   - Move hand up to zoom in
   - Move hand down to zoom out
   - 250ms priming delay before zoom activates

5. **Share (3 fingers: index, middle, ring)**
   - Generates QR code for current route
   - QR code contains Google Maps navigation link
   - Displays in bottom-left corner

6. **Open Palm (4-5 fingers extended)**
   - Neutral/stop gesture
   - Resets active operations
   - Does not close QR code (only new route generation does)

## Voice Commands

The system supports the following voice commands:

### Place Selection
- **"go to [place name]"** - Selects a visible place on the map
  - First searches all currently visible map labels
  - Falls back to geocoding if not found in visible features
  - Automatically flies to location and locks onto it
  - Example: "go to Central Park", "go to Times Square"

### Route Commands
- **"get route"** or **"show route"** - Calculates walking route to selected place
- **"get qr"** or **"show qr"** - Generates QR code for current route

### Map Navigation
- **"zoom in"** - Zooms the map in
- **"zoom out"** - Zooms the map out
- **"pan left"** - Pans the map to the left
- **"pan right"** - Pans the map to the right
- **"pan up"** - Pans the map up (north)
- **"pan down"** - Pans the map down (south)

### System Control
- **"reset"** or **"go home"** - Returns map to kiosk location
- **"close qr"** or **"hide qr"** - Closes the QR code overlay

## Usage Tips

1. **Gesture Recognition:**
   - Stand 1-2 meters from the camera for optimal performance
   - Ensure good lighting conditions
   - Keep hand visible within the webcam frame

2. **Voice Commands:**
   - Speak clearly and wait for recognition
   - Use Chrome or Edge browser for best voice recognition support
   - "go to [place name]" commands work best with natural place names

3. **Selection Process:**
   - Use pointer gesture to move cursor over desired location
   - Hold cursor still for 1 second to lock (cursor turns red)
   - Use pinch gesture to confirm and get route

4. **Auto-Reset:**
   - System automatically resets to kiosk location after 30 seconds of inactivity
   - Any gesture or voice command resets the inactivity timer



