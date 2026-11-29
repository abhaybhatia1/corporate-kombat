<%@ page import="java.util.List" %>
<%@ page import="com.bus.model.Bus" %>

<html>
<body>

<h2>Bus List</h2>

<%
List<Bus> buses = (List<Bus>) request.getAttribute("buses");
if(buses != null){
    for(Bus bus : buses){
%>

Bus Name: <%= bus.getBusName() %><br>
Location: <%= bus.getLocation() %><br>
Price: <%= bus.getTicketPrice() %><br>
<hr>

<%
    }
}
%>

</body>
</html>