import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DBConnection {
    private static final String URL = "jdbc:mysql://localhost:3306/movie_booking";
    private static final String USER = "root";
    private static final String PASSWORD = "Poonam@1";

    public static Connection getConnection() {
        Connection conn = null;
        try {
            // Ensure the JDBC driver is loaded (optional in newer JDBC versions, but good practice)
            Class.forName("com.mysql.cj.jdbc.Driver");
            conn = DriverManager.getConnection(URL, USER, PASSWORD);
        } catch (ClassNotFoundException e) {
            System.err.println("MySQL JDBC Driver not found. Ensure it is added to your project dependencies.");
            e.printStackTrace();
        } catch (SQLException e) {
            System.err.println("Connection failed. Check your database credentials and ensure MySQL is running.");
            e.printStackTrace();
        }
        return conn;
    }
}
