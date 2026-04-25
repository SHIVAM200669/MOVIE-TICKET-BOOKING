# Movie Ticket Booking System

A complete Movie Ticket Booking system built with a pure Java (JDBC) backend and a sleek HTML/CSS/JS frontend.

## 🗄️ Database Setup (MySQL)
1. Open your MySQL client (e.g., MySQL Workbench or terminal).
2. Ensure your credentials match the ones in `src/DBConnection.java`:
   - **Username**: `root`
   - **Password**: `Poonam@1`
3. Execute the `schema.sql` file provided in the root directory. This will:
   - Create the `movie_booking` database.
   - Create all necessary tables (`users`, `movies`, `shows`, `bookings`).
   - Insert the default Admin (`shivam` / `shivam123`) and some sample movie data.

## ⚙️ Backend Setup (IntelliJ IDEA)
Since this is a simple Java project without Maven, follow these steps to run the backend:

1. Open IntelliJ IDEA and click **File -> Open**. Select the `DBMS PTOJECT` folder.
2. Ensure the `src` folder is marked as a Sources Root (Right-click `src` -> Mark Directory as -> Sources Root).
3. **Add JDBC Driver**:
   - Download the MySQL Connector/J `.jar` file (if you haven't already).
   - In IntelliJ, go to **File -> Project Structure -> Modules -> Dependencies**.
   - Click the **+** button -> **JARs or directories**, and select the downloaded MySQL Connector JAR.
   - Click Apply and OK.
4. Open `src/Main.java`.
5. Click the green **Run** button to start the console application.
6. Use the on-screen menus to navigate as an Admin or User.

## 🎨 Frontend Setup
The frontend is built using pure HTML, CSS, and JS. It operates independently for demonstration purposes.

1. Navigate to the `web` folder.
2. Double-click on `login.html` to open it in your default web browser.
3. The interface features a simulated backend connection using JavaScript, demonstrating how a real REST API would be consumed.
4. **Features**:
   - Sleek styling with custom properties and transitions.
   - Form mock-validation.
   - Interactive Seat Selection on `booking.html`.

## 🔌 Frontend ↔ Backend Connection Note
Currently, the Java Backend runs as a Console Application, while the Web Frontend uses JavaScript mock data. 
To connect them in the future:
1. Wrap the Java Backend services inside **Java Servlets** or a **Spring Boot** REST controller.
2. In `web/js/app.js`, replace the mock logic with `fetch()` calls. 
   *(Example: `fetch('http://localhost:8080/api/book', { method: 'POST', body: JSON.stringify(data) })`)*

## ✨ Bonus Features Implemented
- Interactive Seat Selection Grid (HTML/CSS/JS).
- Ticket printing to a `.txt` receipt upon booking (Java).
- Premium user interface with modern aesthetics.
