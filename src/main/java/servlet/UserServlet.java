package servlet;

import javax.servlet.http.*;
import javax.servlet.*;
import java.io.IOException;
import java.util.*;

import com.fasterxml.jackson.databind.ObjectMapper;
import model.User;

public class UserServlet extends HttpServlet {

    private final List<User> users = new ArrayList<>();
    private int idCounter = 1;
    private final ObjectMapper mapper = new ObjectMapper();

    // CORS for TypeScript frontend
    private void setCors(HttpServletResponse res) {
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    }

    @Override
    protected void doOptions(HttpServletRequest req, HttpServletResponse res) {
        setCors(res);
        res.setStatus(HttpServletResponse.SC_OK);
    }

    // READ ALL
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse res) throws IOException {
        setCors(res);
        res.setContentType("application/json");
        mapper.writeValue(res.getWriter(), users);
    }

    // CREATE
    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse res) throws IOException {
        setCors(res);
        res.setContentType("application/json");
        User user = mapper.readValue(req.getReader(), User.class);
        user.setId(idCounter++);
        users.add(user);
        mapper.writeValue(res.getWriter(), user);
    }

    // UPDATE
    @Override
    protected void doPut(HttpServletRequest req, HttpServletResponse res) throws IOException {
        setCors(res);
        res.setContentType("application/json");
        User updated = mapper.readValue(req.getReader(), User.class);
        for (User u : users) {
            if (u.getId() == updated.getId()) {
                u.setName(updated.getName());
                u.setEmail(updated.getEmail());
                u.setPhone(updated.getPhone());
                u.setCountry(updated.getCountry());
                mapper.writeValue(res.getWriter(), u);
                return;
            }
        }
        res.setStatus(HttpServletResponse.SC_NOT_FOUND);
    }

    // DELETE
    @Override
    protected void doDelete(HttpServletRequest req, HttpServletResponse res) throws IOException {
        setCors(res);
        String idStr = req.getParameter("id");
        if (idStr == null) {
            res.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            return;
        }
        int id = Integer.parseInt(idStr);
        users.removeIf(u -> u.getId() == id);
        res.setStatus(HttpServletResponse.SC_NO_CONTENT);
    }
}
