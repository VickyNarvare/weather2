# 🌤️ Modern Weather App

A beautiful, responsive weather application built with Flask and modern CSS. Get real-time weather updates for any city worldwide with an elegant glass morphism design.

![Weather App Preview](https://img.shields.io/badge/Status-Active-brightgreen) ![Python](https://img.shields.io/badge/Python-3.7+-blue) ![Flask](https://img.shields.io/badge/Flask-2.0+-red) ![CSS3](https://img.shields.io/badge/CSS3-Modern-orange)

## ✨ Features

### 🎨 **Modern Design**
- **Glass Morphism UI** - Transparent cards with blur effects
- **Gradient Backgrounds** - Beautiful purple to pink gradients
- **Smooth Animations** - Fade-in effects and hover transitions
- **Responsive Design** - Works perfectly on desktop and mobile
- **Custom Typography** - Inter font for modern look

### 🌍 **Weather Features**
- **Current Weather** - Temperature, description, humidity, wind speed
- **12-Hour Forecast** - Hourly weather predictions
- **5-Day Forecast** - Extended weather outlook
- **Global Cities** - Search weather for any city worldwide
- **Unit Toggle** - Switch between Celsius and Fahrenheit
- **Weather Icons** - Emoji-based weather representations

### 🚀 **Technical Features**
- **Flask Backend** - Lightweight Python web framework
- **OpenWeatherMap API** - Reliable weather data source
- **Pure CSS** - No Bootstrap dependency
- **Demo Mode** - Works even without API key
- **Error Handling** - Graceful error messages
- **Loading States** - Smooth loading animations

## 🛠️ Installation

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

### Step 1: Clone or Download
```bash
# If using git
git clone <repository-url>
cd weather-app

# Or download and extract the ZIP file
```

### Step 2: Install Dependencies
```bash
pip install flask requests
```

### Step 3: Get API Key (Optional)
1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key
4. Replace the API key in `app.py`:
```python
OWM_API_KEY = "your_api_key_here"
```

**Note:** The app works in demo mode without an API key!

### Step 4: Run the Application
```bash
python app.py
```

### Step 5: Open in Browser
Navigate to `http://localhost:5000`

## 📁 Project Structure

```
weather-app/
├── app.py                 # Flask application
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── style.css         # Modern CSS styles
│   └── script.js         # JavaScript functionality
├── README.md             # This file
└── requirements.txt      # Python dependencies (optional)
```

## 🎯 Usage

1. **Search Weather**: Enter any city name in the search box
2. **View Current Weather**: See temperature, description, and details
3. **Check Forecasts**: Scroll through hourly and daily forecasts
4. **Toggle Units**: Click the °C/°F button to switch temperature units
5. **Responsive**: Use on any device - desktop, tablet, or mobile

## 🌟 Screenshots

### Desktop View
- Clean, modern interface with glass morphism effects
- Large temperature display with weather details
- Horizontal scrolling hourly forecast
- Grid-based daily forecast cards

### Mobile View
- Fully responsive design
- Touch-friendly interface
- Optimized for small screens
- Smooth scrolling and animations

## 🔧 Configuration

### API Key Setup
```python
# In app.py, replace with your API key
OWM_API_KEY = os.environ.get("OWM_API_KEY") or "your_api_key_here"
```

### Environment Variable (Recommended)
```bash
# Set environment variable
export OWM_API_KEY="your_api_key_here"

# Or on Windows
set OWM_API_KEY=your_api_key_here
```

### Demo Mode
The app automatically falls back to demo mode if:
- No API key is provided
- API key is invalid or not activated
- API requests fail

## 🎨 Customization

### Colors
Edit `static/style.css` to change the color scheme:
```css
/* Main gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);

/* Accent colors */
color: #667eea;
```

### Fonts
Change the font family in CSS:
```css
font-family: 'Your-Font', -apple-system, BlinkMacSystemFont, sans-serif;
```

### Layout
Modify grid layouts and spacing in the CSS file for different arrangements.

## 🐛 Troubleshooting

### Common Issues

**1. API Key Not Working**
- New API keys take up to 2 hours to activate
- Check if the key is correctly placed in `app.py`
- Verify your OpenWeatherMap account is active

**2. CSS Not Loading**
- Ensure `static/style.css` exists
- Check Flask static file serving
- Clear browser cache

**3. City Not Found**
- Try different city name variations
- Use major city names
- Check spelling

**4. Port Already in Use**
```bash
# Change port in app.py
app.run(debug=True, port=5001)  # Use different port
```

## 📱 Browser Support

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Mobile browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

**Vicky Narvare**
- 💻 Full Stack Developer
- 🌟 Passionate about modern web design
- 📧 Contact: [Your Email]
- 🔗 Portfolio: [Your Website]

## 🙏 Acknowledgments

- **OpenWeatherMap** - Weather data API
- **Google Fonts** - Inter typography
- **CSS Tricks** - Glass morphism inspiration
- **Flask Community** - Excellent documentation

## 🔮 Future Enhancements

- [ ] Weather maps integration
- [ ] Location-based auto-detection
- [ ] Weather alerts and notifications
- [ ] Historical weather data
- [ ] Multiple language support
- [ ] Dark/Light theme toggle
- [ ] Weather widgets
- [ ] PWA (Progressive Web App) support

---

**Made with ❤️ by Vicky Narvare © 2025**

*Get beautiful weather updates with style!* 🌤️