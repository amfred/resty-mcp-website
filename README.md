# 🐾 Happy Paws Pet Store Website

A beautiful, responsive website that displays pets from the Resty MCP Example API. This modern web application provides an intuitive interface for browsing, searching, and adopting pets.

## ✨ Features

- 🎨 **Modern Design**: Beautiful, responsive UI with smooth animations
- 🔍 **Smart Search**: Search pets by name, breed, species, or description
- 🏷️ **Advanced Filtering**: Filter by species, breed, and availability
- 📱 **Mobile Responsive**: Works perfectly on all device sizes
- 🖼️ **Pet Details Modal**: Detailed view with adoption functionality
- 🎉 **Real-time Updates**: Live adoption status updates
- 🌐 **API Integration**: Connects to the Flask REST API
- ⚡ **Fast Performance**: Optimized for speed and user experience

## 🚀 Quick Start

### Prerequisites
- The [Resty MCP Example API](../resty-mcp-example) must be running on port 5001
- A modern web browser

### Running the Website

1. **Start the API Server** (in a separate terminal):
   ```bash
   cd ../resty-mcp-example
   python app.py
   ```

2. **Open the Website**:
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (if you have it)
     npx serve .
     
     # Then visit http://localhost:8000
     ```

## 🎯 How to Use

### Browse Pets
- View all available pets in a beautiful grid layout
- Click on any pet card to see detailed information
- Use the search bar to find specific pets

### Search & Filter
- **Search**: Type in the search box to find pets by name, breed, or description
- **Species Filter**: Select "Dogs", "Cats", "Birds", or "All Species"
- **Breed Filter**: Choose from available breeds (updates based on species)
- **Available Only**: Check this box to show only pets that haven't been adopted

### Adopt a Pet
1. Click on a pet card to open the details modal
2. Click "Adopt Me!" button
3. The pet's status will update immediately
4. You'll see a success notification

## 🛠️ Technical Details

### Architecture
- **Frontend**: Pure HTML, CSS, and JavaScript (no frameworks)
- **API Integration**: Fetch API for REST communication
- **Styling**: Modern CSS with Flexbox and Grid
- **Icons**: Font Awesome for beautiful icons
- **Fonts**: Inter font family for clean typography

### File Structure
```
resty-mcp-website/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
├── .gitmessage         # Git commit template
└── README.md           # This file
```

### API Endpoints Used
- `GET /pets` - Fetch all pets
- `GET /pets/:id` - Get specific pet details
- `PUT /pets/:id/adopt` - Adopt a pet

## 🎨 Design Features

### Visual Elements
- **Gradient Backgrounds**: Beautiful purple gradients
- **Card-based Layout**: Clean pet cards with hover effects
- **Smooth Animations**: Transitions and hover states
- **Modal Dialogs**: Elegant pet detail modals
- **Toast Notifications**: Success/error messages
- **Responsive Grid**: Adapts to any screen size

### User Experience
- **Intuitive Navigation**: Smooth scrolling between sections
- **Loading States**: Visual feedback during API calls
- **Error Handling**: Graceful error messages
- **Keyboard Support**: ESC key closes modals
- **Touch Friendly**: Optimized for mobile devices

## 🔧 Customization

### Changing the API URL
Edit the `API_BASE_URL` constant in `script.js`:
```javascript
const API_BASE_URL = 'http://your-api-server:port';
```

### Styling Modifications
- Colors: Modify CSS custom properties in `styles.css`
- Layout: Adjust grid and flexbox properties
- Animations: Customize transition durations and effects

### Adding Features
- **Pet Photos**: Replace emoji icons with actual images
- **User Authentication**: Add login/signup functionality
- **Favorites**: Allow users to save favorite pets
- **Reviews**: Add pet review system

## 🐛 Troubleshooting

### Common Issues

**"Failed to load pets" Error**
- Ensure the API server is running on port 5001
- Check browser console for detailed error messages
- Verify CORS is enabled in the API

**Pets Not Displaying**
- Check if the API is returning data
- Verify the API URL is correct
- Look for JavaScript errors in browser console

**Styling Issues**
- Clear browser cache
- Check if CSS file is loading properly
- Verify Font Awesome is loading

## 🌟 Future Enhancements

- [ ] Pet photo uploads and display
- [ ] User accounts and favorites
- [ ] Advanced search with filters
- [ ] Pet adoption history
- [ ] Email notifications
- [ ] Social sharing features
- [ ] Multi-language support
- [ ] Dark mode theme

## 📱 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

## 🤝 Contributing

This project is part of the Resty MCP Example suite. Feel free to:
- Report bugs or issues
- Suggest new features
- Submit pull requests
- Improve documentation

## 📄 License

This project is open source and available under the MIT License.

---

**Made with ❤️ for pet lovers everywhere!**
