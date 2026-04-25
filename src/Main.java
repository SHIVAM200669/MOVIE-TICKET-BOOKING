import services.AdminService;
import services.BookingService;
import services.UserService;

import java.sql.Connection;
import java.util.Scanner;

public class Main {
    private static Scanner scanner = new Scanner(System.in);
    private static Connection conn;
    private static UserService userService;
    private static AdminService adminService;
    private static BookingService bookingService;
    private static int currentUserId = -1;

    public static void main(String[] args) {
        conn = DBConnection.getConnection();
        if (conn == null) {
            System.out.println("Could not establish a database connection. Exiting...");
            return;
        }

        userService = new UserService(conn);
        adminService = new AdminService(conn);
        bookingService = new BookingService(conn);

        while (true) {
            System.out.println("\n=== MOVIE TICKET BOOKING SYSTEM ===");
            System.out.println("1. Login");
            System.out.println("2. Register (User only)");
            System.out.println("3. Exit");
            System.out.print("Choose an option: ");
            
            int choice = scanner.nextInt();
            scanner.nextLine(); // consume newline
            
            switch (choice) {
                case 1:
                    loginFlow();
                    break;
                case 2:
                    registerFlow();
                    break;
                case 3:
                    System.out.println("Goodbye!");
                    System.exit(0);
                    break;
                default:
                    System.out.println("Invalid option.");
            }
        }
    }

    private static void registerFlow() {
        System.out.print("Enter username: ");
        String username = scanner.nextLine();
        System.out.print("Enter password: ");
        String password = scanner.nextLine();
        
        if (userService.registerUser(username, password)) {
            System.out.println("Registration successful! You can now login.");
        }
    }

    private static void loginFlow() {
        System.out.print("Enter username: ");
        String username = scanner.nextLine();
        System.out.print("Enter password: ");
        String password = scanner.nextLine();

        String role = userService.loginUser(username, password);

        if (role == null) {
            System.out.println("Invalid credentials.");
        } else {
            System.out.println("Login successful. Welcome, " + username + "!");
            currentUserId = userService.getUserId(username);
            
            if ("ADMIN".equals(role)) {
                adminDashboard();
            } else {
                userDashboard();
            }
            currentUserId = -1; // reset on logout
        }
    }

    private static void adminDashboard() {
        while (true) {
            System.out.println("\n=== ADMIN DASHBOARD ===");
            System.out.println("1. Add Movie");
            System.out.println("2. Update Movie");
            System.out.println("3. Delete Movie");
            System.out.println("4. View All Bookings");
            System.out.println("5. Logout");
            System.out.print("Choose: ");
            
            int choice = scanner.nextInt();
            scanner.nextLine();

            switch (choice) {
                case 1:
                    System.out.print("Title: ");
                    String title = scanner.nextLine();
                    System.out.print("Genre: ");
                    String genre = scanner.nextLine();
                    System.out.print("Duration (mins): ");
                    int duration = scanner.nextInt();
                    adminService.addMovie(title, genre, duration);
                    break;
                case 2:
                    System.out.print("Movie ID to update: ");
                    int uId = scanner.nextInt();
                    scanner.nextLine();
                    System.out.print("New Title: ");
                    String newTitle = scanner.nextLine();
                    System.out.print("New Genre: ");
                    String newGenre = scanner.nextLine();
                    System.out.print("New Duration (mins): ");
                    int newDuration = scanner.nextInt();
                    adminService.updateMovie(uId, newTitle, newGenre, newDuration);
                    break;
                case 3:
                    System.out.print("Movie ID to delete: ");
                    int dId = scanner.nextInt();
                    adminService.deleteMovie(dId);
                    break;
                case 4:
                    adminService.viewBookings();
                    break;
                case 5:
                    return; // logout
                default:
                    System.out.println("Invalid option.");
            }
        }
    }

    private static void userDashboard() {
        while (true) {
            System.out.println("\n=== USER DASHBOARD ===");
            System.out.println("1. View Movies");
            System.out.println("2. View Shows");
            System.out.println("3. Book Ticket");
            System.out.println("4. My Booking History");
            System.out.println("5. Logout");
            System.out.print("Choose: ");
            
            int choice = scanner.nextInt();
            scanner.nextLine();

            switch (choice) {
                case 1:
                    bookingService.viewMovies();
                    break;
                case 2:
                    bookingService.viewShows();
                    break;
                case 3:
                    System.out.print("Enter Show ID: ");
                    int showId = scanner.nextInt();
                    System.out.print("Enter Number of Seats: ");
                    int seats = scanner.nextInt();
                    bookingService.bookTicket(currentUserId, showId, seats);
                    break;
                case 4:
                    bookingService.bookingHistory(currentUserId);
                    break;
                case 5:
                    return; // logout
                default:
                    System.out.println("Invalid option.");
            }
        }
    }
}
