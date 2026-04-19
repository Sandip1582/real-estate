# PrimeRealty Real Estate WordPress Theme

Welcome to the PrimeRealty Real Estate project! This repository contains both a static HTML/CSS/JS design and a fully functional custom WordPress theme built from that design.

## Project Structure

*   **/ (Root Directory):** Contains the original static HTML, CSS, and JS files that serve as the foundation of the design.
*   **/primerealty-theme:** Contains the complete custom WordPress theme, fully integrated with WordPress standards, custom post types, and Customizer API.

## Features

*   **Custom Post Types:** Includes a `property` custom post type for managing real estate listings.
*   **Customizer API:** Extensive use of the WordPress Customizer to allow easy modification of theme colors, typography, hero sections, and more without writing code.
*   **Modular Template Parts:** Uses standard WordPress template parts (`header.php`, `footer.php`, `template-parts/`, etc.) for maintainability.
*   **Enqueued Assets:** All CSS and JavaScript are properly enqueued via `functions.php`.
*   **Responsive Design:** Fully responsive and mobile-friendly layouts based on modern CSS techniques.

## Installation (WordPress Theme)

1.  Download or clone this repository.
2.  Copy or upload the `primerealty-theme` folder to your WordPress installation's `wp-content/themes/` directory.
3.  Log in to your WordPress admin dashboard.
4.  Navigate to **Appearance > Themes**.
5.  Locate "PrimeRealty" and click **Activate**.

## Theme Configuration

Once activated, you can customize the theme by going to **Appearance > Customize** in the WordPress dashboard. Here you can adjust:
*   Site Identity (Logo, Title, Tagline)
*   Colors
*   Homepage Hero settings
*   Contact Information

## Adding Properties

1.  Go to the **Properties** section in the left-hand menu of the WordPress dashboard.
2.  Click **Add New**.
3.  Provide the property details (Title, Description, Price, Location, Features, etc.) and set a Featured Image.
4.  Publish to display the property on your site.

## Development

If you wish to make changes to the original static design, you can find the `index.html` and associated asset files in the root directory. To modify the WordPress theme, edit the PHP and CSS files within the `primerealty-theme` directory.

## License

This project is licensed under the MIT License.
