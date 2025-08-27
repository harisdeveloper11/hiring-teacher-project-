# EduHire - Teacher Hiring Website

A modern, fully responsive website for hiring teachers in Web Development, MS Office, and Graphic Design.

## Features

- Modern and animated UI with smooth scrolling and transitions
- Responsive design that works on all devices (mobile, tablet, desktop)
- Interactive sections showcasing services, teachers, and testimonials
- Animated testimonial slider
- Functional contact form with validation
- Scroll animations for enhanced user experience

## File Structure

- `index.html` - Main HTML structure
- `styles.css` - Complete styling with animations and responsive design
- `script.js` - JavaScript functionality for animations, testimonial slider, and form handling

## How to Use

1. Simply open the `index.html` file in any modern web browser.
2. Navigate through the sections using the navigation menu.
3. Click on "Hire Teacher" buttons to go to the contact form.
4. Fill out the form to submit a teacher request.

## Customization

### Changing Colors

The website uses CSS variables for easy color customization. Open `styles.css` and modify the root variables:

```css
:root {
    --primary-color: #3d5af1;  /* Main color */
    --secondary-color: #22d3ee;  /* Secondary color */
    --accent-color: #fb6f92;  /* Accent color */
    /* Other variables... */
}
```

### Adding More Teachers

To add more teachers, duplicate the teacher card HTML structure in the teachers section:

```html
<div class="teacher-card animate-on-scroll">
    <div class="teacher-image">
        <img src="IMAGE_URL" alt="Teacher Name">
    </div>
    <h3>Teacher Name</h3>
    <p class="teacher-title">Teacher Title</p>
    <p class="teacher-description">Teacher Description</p>
    <div class="teacher-skills">
        <span>Skill 1</span>
        <span>Skill 2</span>
        <span>Skill 3</span>
    </div>
    <a href="#contact" class="btn btn-outline">Hire Teacher</a>
</div>
```

### Adding More Services

To add more services, duplicate the service card HTML structure in the services section:

```html
<div class="service-card animate-on-scroll">
    <div class="service-icon">
        <i class="fas fa-icon-name"></i>
    </div>
    <h3>Service Name</h3>
    <p>Service Description</p>
    <ul class="service-features">
        <li>Feature 1</li>
        <li>Feature 2</li>
        <li>Feature 3</li>
    </ul>
    <a href="#contact" class="btn btn-outline">Hire Teacher</a>
</div>
```

## Technology Used

- HTML5
- CSS3 (with Flexbox and Grid)
- JavaScript (ES6+)
- Font Awesome for icons
- Google Fonts (Poppins)

## Future Enhancements

- Backend integration for form submission
- User authentication for students and teachers
- Booking system for scheduling classes
- Reviews and ratings system
- Blog section for educational content 