# Product Landing Page - GenZ Tech

A modern, responsive product landing page for showcasing products with an elegant design and smooth user experience. This project features a clean interface for displaying product details, images, reviews, and related products.

## 🌟 Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Interactive Product Gallery**: Clickable thumbnail images to change the main product image
- **Product Details**: Comprehensive product information including:
  - Product name, rating, and price
  - Product description
  - Add to cart functionality
  - Product highlights (Original product, COD, Returns)
- **Tabbed Content**: Switch between product description and reviews
- **Related Products**: Display related products in a grid layout with hover effects
- **Navigation Bar**: 
  - Desktop menu with hover effects
  - Mobile-friendly hamburger menu with sidebar
  - Search functionality
  - User profile dropdown menu
  - Shopping cart with item count
- **Footer**: 
  - Company information and links
  - Contact information with social media links
  - Responsive footer layout
- **Smooth Animations**: Hover effects and transitions throughout the page

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: 
  - Flexbox and Grid layouts
  - CSS Grid for responsive design
  - Media queries for mobile responsiveness
  - Custom animations and transitions
- **JavaScript**: 
  - Interactive functionality
  - Image switching
  - Tab switching
  - Sidebar toggle
  - Cart functionality
- **Google Fonts**: Outfit font family

## 📁 Project Structure

```
Product Landing page/
│
├── index.html          # Main HTML file
├── style.css           # Stylesheet with all styling
├── script.js           # JavaScript functionality
├── Readme.md           # Project documentation
│
├── Images/
│   ├── logo.png        # Website logo
│   ├── cart.png        # Shopping cart icon
│   ├── menu.png        # Hamburger menu icon
│   ├── profile_icon.png # User profile icon
│   ├── search_bar.png  # Search icon
│   ├── p_img3_2.png    # Product images
│   ├── p_img3_3.png    # Product images
│   ├── p_img3_4.png    # Product images
│   ├── p_img3_6.png    # Related product images
│   ├── p_img3_9.png    # Related product images
│   └── p_img3_11.png   # Related product images
│
└── (Additional HTML files referenced)
    ├── about.html      # About page (referenced)
    └── privacy.html    # Privacy policy page (referenced)
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for local development)

### Installation

1. **Clone or download the repository**
   ```bash
   git clone <repository-url>
   cd "Product Landing page"
   ```

2. **Ensure all image files are in the project directory**
   - Make sure all image files (logo.png, cart.png, menu.png, etc.) are in the same directory as `index.html`

3. **Open the project**
   - Option 1: Simply open `index.html` in your web browser
   - Option 2: Use a local development server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     ```
   - Then navigate to `http://localhost:8000` in your browser

## Usage

### Navigation
- **Desktop**: Use the navigation menu at the top to navigate between sections
- **Mobile**: Click the hamburger menu icon to open the sidebar menu

### Product Interaction
- **Change Product Image**: Click on any thumbnail image to change the main product image
- **View Details**: Click on the "Description" or "Reviews" tabs to switch between content
- **Add to Cart**: Click the "Add to Cart" button to add the product to your cart

### User Features
- **Search**: Click the search icon to open the search functionality
- **Profile**: Hover over the profile icon to see dropdown menu options
- **Cart**: View cart items and count in the cart icon

## Responsive Breakpoints

- **Mobile**: max-width: 768px
- **Tablet**: 768px - 1024px
- **Desktop**: min-width: 640px (full features)
- **Small Mobile**: max-width: 480px (additional optimizations)

## Key Features Explained

### Product Gallery
- Thumbnails are displayed horizontally on mobile and vertically on desktop
- Clicking a thumbnail updates the main product image instantly
- Smooth transitions and hover effects enhance user experience

### Responsive Footer
- Desktop: Three-column layout (Logo/Description, Company Links, Contact Info)
- Tablet: Flexible row layout
- Mobile: Stacked vertical layout with centered content

### Interactive Elements
- Hover effects on navigation items
- Product card hover animations
- Smooth sidebar transitions
- Tab switching functionality

## Customization

### Changing Colors
Edit the color values in `style.css`:
- Primary text color: `#414141`
- Star rating color: `#ff9529`
- Button background: `black`
- Link colors: `#666`

### Adding Products
1. Add product images to the project directory
2. Update the `index.html` file with new product information
3. Modify the related products section to display new items

### Modifying Layout
- Footer layout can be adjusted in the `.footer-content` class
- Product grid can be customized in the `.product-grid` class
- Navigation menu can be modified in the `.navbar` section

##  Contact

- **Phone**: +92-313-1647722
- **Email**: khubaibashraf09@gmail.com
- **LinkedIn**: [Khubaib Ashraf](https://www.linkedin.com/in/khubaib-ashraf-049760331/)
- **WhatsApp**: [Contact via WhatsApp](https://wa.me/923131647722?text=Hello%20I%20want%20more%20info%20about%20product.)

## License

© Copyright 2025 @ genztech.dev - All Rights Reserved.

##  Acknowledgments

- Google Fonts for the Outfit font family
- All contributors and testers of this project

##  Future Enhancements

- [ ] Backend integration for dynamic product data
- [ ] User authentication system
- [ ] Shopping cart persistence
- [ ] Product search functionality
- [ ] Payment gateway integration
- [ ] Product reviews and ratings system
- [ ] Multi-language support
- [ ] Dark mode theme

##  Notes

- This is a frontend-only project
- All JavaScript functions are currently simulated/placeholder implementations
- Image paths are relative to the HTML file location
- Ensure all image assets are present for the page to display correctly

---

**Developed by**: GenZ Tech  
**Version**: 1.0.0  
**Last Updated**: 2025
