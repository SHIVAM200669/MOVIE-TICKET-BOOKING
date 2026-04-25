package services;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public class AdminService {
    private Connection conn;

    public AdminService(Connection conn) {
        this.conn = conn;
    }

    public void addMovie(String title, String genre, int duration) {
        String query = "INSERT INTO movies (title, genre, duration) VALUES (?, ?, ?)";
        try (PreparedStatement pstmt = conn.prepareStatement(query)) {
            pstmt.setString(1, title);
            pstmt.setString(2, genre);
            pstmt.setInt(3, duration);
            int rows = pstmt.executeUpdate();
            if (rows > 0) {
                System.out.println("Movie added successfully!");
            }
        } catch (SQLException e) {
            System.err.println("Error adding movie: " + e.getMessage());
        }
    }

    public void updateMovie(int movieId, String newTitle, String newGenre, int newDuration) {
        String query = "UPDATE movies SET title = ?, genre = ?, duration = ? WHERE movie_id = ?";
        try (PreparedStatement pstmt = conn.prepareStatement(query)) {
            pstmt.setString(1, newTitle);
            pstmt.setString(2, newGenre);
            pstmt.setInt(3, newDuration);
            pstmt.setInt(4, movieId);
            int rows = pstmt.executeUpdate();
            if (rows > 0) {
                System.out.println("Movie updated successfully!");
            } else {
                System.out.println("Movie not found!");
            }
        } catch (SQLException e) {
            System.err.println("Error updating movie: " + e.getMessage());
        }
    }

    public void deleteMovie(int movieId) {
        String query = "DELETE FROM movies WHERE movie_id = ?";
        try (PreparedStatement pstmt = conn.prepareStatement(query)) {
            pstmt.setInt(1, movieId);
            int rows = pstmt.executeUpdate();
            if (rows > 0) {
                System.out.println("Movie deleted successfully!");
            } else {
                System.out.println("Movie not found!");
            }
        } catch (SQLException e) {
            System.err.println("Error deleting movie: " + e.getMessage());
        }
    }

    public void viewBookings() {
        String query = "SELECT b.booking_id, u.username, m.title, s.show_time, b.seats_booked, b.total_price " +
                       "FROM bookings b " +
                       "JOIN users u ON b.user_id = u.id " +
                       "JOIN shows s ON b.show_id = s.show_id " +
                       "JOIN movies m ON s.movie_id = m.movie_id";
        
        try (PreparedStatement pstmt = conn.prepareStatement(query);
             ResultSet rs = pstmt.executeQuery()) {
            
            System.out.println("\n--- All Bookings ---");
            while (rs.next()) {
                System.out.printf("Booking ID: %d | User: %s | Movie: %s | Time: %s | Seats: %d | Total: $%.2f%n",
                        rs.getInt("booking_id"), rs.getString("username"), rs.getString("title"),
                        rs.getString("show_time"), rs.getInt("seats_booked"), rs.getDouble("total_price"));
            }
            System.out.println("--------------------");
        } catch (SQLException e) {
            System.err.println("Error viewing bookings: " + e.getMessage());
        }
    }
}
