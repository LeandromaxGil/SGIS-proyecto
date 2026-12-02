import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/RegistrarInspeccionServlet")
public class RegistrarInspeccionServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    
    // Datos de conexión a la base de datos
    private static final String URL = "jdbc:mysql://127.0.0.1:3307/sgis_db?useSSL=false&serverTimezone=UTC";
    private static final String USUARIO = "root";
    private static final String CONTRASENA = "";

    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        // Configurar codificación de caracteres
        request.setCharacterEncoding("UTF-8");
        response.setContentType("text/html;charset=UTF-8");
        PrintWriter salida = response.getWriter();
        
        // Obtener datos del formulario
        String area = request.getParameter("area");
        String fecha = request.getParameter("fecha");
        String inspector = request.getParameter("inspector");
        String norma = request.getParameter("norma");
        String observaciones = request.getParameter("observaciones");
        String elementos = request.getParameter("elementos");
        String riesgo = request.getParameter("riesgo");
        String rutaFoto = request.getParameter("ruta_foto");
        
        Connection conexion = null;
        PreparedStatement declaracion = null;
        
        try {
            // 1. Cargar el controlador JDBC de MySQL
            Class.forName("com.mysql.cj.jdbc.Driver");
            
            // 2. Establecer la conexión con la base de datos
            conexion = DriverManager.getConnection(URL, USUARIO, CONTRASENA);
            
            // 3. Consulta SQL para insertar datos
            String sql = "INSERT INTO inspecciones (area, fecha, inspector, norma, observaciones, " +
                         "elementos_adquirir, nivel_riesgo, ruta_foto) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
            
            declaracion = conexion.prepareStatement(sql);
            declaracion.setString(1, area);
            declaracion.setString(2, fecha);
            declaracion.setString(3, inspector);
            declaracion.setString(4, norma);
            declaracion.setString(5, observaciones);
            declaracion.setString(6, elementos);
            declaracion.setString(7, riesgo);
            declaracion.setString(8, rutaFoto);
            
            // 4. Ejecutar la inserción
            int filasInsertadas = declaracion.executeUpdate();
            
            // 5. Mostrar mensaje de éxito
            if (filasInsertadas > 0) {
                salida.println("<!DOCTYPE html>");
                salida.println("<html lang='es'>");
                salida.println("<head>");
                salida.println("<meta charset='UTF-8'>");
                salida.println("<title>Registro Exitoso</title>");
                salida.println("<style>");
                salida.println("body { font-family: Arial, sans-serif; text-align: center; padding-top: 50px; background-color: #f0f2f5; }");
                salida.println(".mensaje-exito { background-color: #d4edda; color: #155724; padding: 30px; border-radius: 8px; max-width: 500px; margin: 0 auto; }");
                salida.println("h2 { margin-top: 0; }");
                salida.println("a { color: #0d6efd; text-decoration: none; font-weight: bold; display: inline-block; margin-top: 20px; }");
                salida.println("a:hover { text-decoration: underline; }");
                salida.println("</style>");
                salida.println("</head>");
                salida.println("<body>");
                salida.println("<div class='mensaje-exito'>");
                salida.println("<h2>✅ Inspección Registrada con Éxito</h2>");
                salida.println("<p>Los datos se guardaron correctamente en la base de datos.</p>");
                salida.println("<a href='../paginas/inspeccion.html'>← Registrar otra inspección</a><br>");
                salida.println("<a href='../index.html'>← Volver al Inicio</a>");
                salida.println("</div>");
                salida.println("</body>");
                salida.println("</html>");
            }
            
        } catch (ClassNotFoundException e) {
            salida.println("<h3 style='color:red; text-align:center;'>❌ Error: No se encontró el conector de MySQL</h3>");
            salida.println("<p style='text-align:center;'>" + e.getMessage() + "</p>");
        } catch (SQLException e) {
            salida.println("<h3 style='color:red; text-align:center;'>❌ Error de conexión con la base de datos</h3>");
            salida.println("<p style='text-align:center;'>" + e.getMessage() + "</p>");
        } catch (Exception e) {
            salida.println("<h3 style='color:red; text-align:center;'>❌ Error inesperado</h3>");
            salida.println("<p style='text-align:center;'>" + e.getMessage() + "</p>");
        } finally {
            // Cerrar conexiones para liberar recursos
            try { if (declaracion != null) declaracion.close(); } catch (SQLException e) { }
            try { if (conexion != null) conexion.close(); } catch (SQLException e) { }
            salida.close();
        }
    }
}
