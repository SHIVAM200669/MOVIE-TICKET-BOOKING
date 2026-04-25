package services;

import java.io.FileWriter;
import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class BookingService {
    private Connection conn;

    public BookingService(Connection conn) {
        this.conn = conn;
    }

    public void viewMovies() {
        String query = "SELECT * FROM movies";
        try (PreparedStatement pstmt = conn.prepareStatement(query);
             ResultSet rs = pstmt.executeQuery()) {
            System.out.println("\n--- Available Movies ---");
            while (rs.next()) {
                System.out.printf("ID: %d | Title: %s | Genre: %s | Duration: %d mins%n",
                        rs.getInt("movie_id"), rs.getString("title"), 
                        rs.getString("genre"), rs.getInt("duration"));
            }
            System.out.println("------------------------");
        } catch (SQLException e) {
            System.err.println("Error fetching movies: " + e.getMessage());
        }
    }

    public void viewShows() {
        String query = "SELECT s.show_id, m.title, s.show_time, s.available_seats " +
                       "FROM shows s JOIN movies m ON s.movie_id = m.movie_id";
        try (PreparedStatement pstmt = conn.prepareStatement(query);
             ResultSet rs = pstmt.executeQuery()) {
            System.out.println("\n--- Available Shows ---");
            while (rs.next()) {
                System.out.printf("Show ID: %d | Movie: %s | Time: %s | Available Seats: %d%n",
                        rs.getInt("show_id"), rs.getString("title"),
                        rs.getString("show_time"), rs.getInt("available_seats"));
            }
            System.out.println("-----------------------");
        } catch (SQLException e) {
            System.err.println("Error fetching shows: " + e.getMessage());
        }
    }

    public void bookTicket(int userId, int showId, int seatsToBook) {
        // Assume price per seat is 10.00 for simplicity
        double pricePerSeat = 10.00;
        
        try {
            conn.setAutoCommit(false); // Start transaction
            
            // 1. Check availability
            String checkQuery = "SELECT available_seats, m.title, s.show_time FROM shows s JOIN movies m ON s.movie_id = m.movie_id WHERE show_id = ?";
            int availableSeats = 0;
            String movieTitle = "";
            String showTime = "";
            
            try (PreparedStatement checkStmt = conn.prepareStatement(checkQuery)) {
                checkStmt.setInt(1, showId);
                ResultSet rs = checkStmt.executeQuery();
                if (rs.next()) {
                    availableSeats = rs.getInt("available_seats");
                    movieTitle = rs.getString("title");
                    showTime = rs.getString("show_time");
                } else {
                    System.out.println("Show not found.");
                    return;
                }
            }
            
            if (availableSeats < seatsToBook) {
                System.out.println("Not enough seats available!");
                return;
            }
            
            // 2. Book the ticket
            double totalPrice = seatsToBook * pricePerSeat;
            String bookQuery = "INSERT INTO bookings (user_id, show_id, seats_booked, total_price) VALUES (?, ?, ?, ?)";
            try (PreparedStatement bookStmt = conn.prepareStatement(bookQuery, PreparedStatement.RETURN_GENERATED_KEYS)) {
                bookStmt.setInt(1, userId);
                bookStmt.setInt(2, showId);
                bookStmt.setInt(3, seatsToBook);
                bookStmt.setDouble(4, totalPrice);
                bookStmt.executeUpdate();
                
                // Get booking ID for receipt
                ResultSet rs = bookStmt.getGeneratedKeys();
                int bookingId = -1;
                if(rs.next()){
                    bookingId = rs.getInt(1);
                }
                
                // 3. Update seats
                String updateQuery = "UPDATE shows SET available_seats = available_seats - ? WHERE show_id = ?";
                try (PreparedStatement updateStmt = conn.prepareStatement(updateQuery)) {
                    updateStmt.setInt(1, seatsToBook);
                    updateStmt.setInt(2, showId);
                    updateStmt.executeUpdate();
                }
                
                conn.commit(); // Commit transaction
                System.out.println("Booking successful! Total Price: $" + totalPrice);
                
                // Generate Receipt
                generateReceipt(bookingId, movieTitle, showTime, seatsToBook, totalPrice);
                
            } catch (SQLException e) {
                conn.rollback();
                throw e;
            } finally {
                conn.setAutoCommit(true);
            }
            
        } catch (SQLException e) {
            System.err.println("Transaction failed: " + e.getMessage());
        }
    }

    public void bookingHistory(int userId) {
        String query = "SELECT b.booking_id, m.title, s.show_time, b.seats_booked, b.total_price " +
                       "FROM bookings b " +
                       "JOIN shows s ON b.show_id = s.show_id " +
                       "JOIN movies m ON s.movie_id = m.movie_id " +
                       "WHERE b.user_id = ?";
        try (PreparedStatement pstmt = conn.prepareStatement(query)) {
            pstmt.setInt(1, userId);
            try (ResultSet rs = pstmt.executeQuery()) {
                System.out.println("\n--- Your Booking History ---");
                while (rs.next()) {
                    System.out.printf("Booking ID: %d | Movie: %s | Time: %s | Seats: %d | Total: $%.2f%n",
                            rs.getInt("booking_id"), rs.getString("title"),
                            rs.getString("show_time"), rs.getInt("seats_booked"), rs.getDouble("total_price"));
                }
                System.out.println("----------------------------");
            }
        } catch (SQLException e) {
            System.err.println("Error fetching booking history: " + e.getMessage());
        }
    }
    
    private void generateReceipt(int bookingId, String title, String showTime, int seats, double price) {
        String filename = "Ticket_" + bookingId + ".txt";
        try (FileWriter writer = new FileWriter(filename)) {
            writer.write("==============================\n");
            writer.write("         MOVIE TICKET         \n");
            writer.write("==============================\n");
            writer.write("Booking ID: " + bookingId + "\n");
            writer.write("Movie: " + title + "\n");
            writer.write("Time: " + showTime + "\n");
            writer.write("Seats Booked: " + seats + "\n");
            writer.write("Total Paid: $" + price + "\n");
            writer.write("==============================\n");
            writer.write("     Thank you for booking!   \n");
            System.out.println("Receipt printed to " + filename);
        } catch (IOException e) {
            System.err.println("Could not print receipt: " + e.getMessage());
        }
    }
}
