package com.bus.dao;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.bus.model.Bus;

@Repository
public class BusDAOImpl implements BusDAO {

    @Autowired
    JdbcTemplate jdbcTemplate;

    @Override
    public void saveBus(Bus bus) {

        String sql =
        "insert into bus(busName, location, ticketPrice) values(?,?,?)";

        jdbcTemplate.update(
        sql,
        bus.getBusName(),
        bus.getLocation(),
        bus.getTicketPrice());
    }

    @Override
    public List<Bus> getAllBuses() {
    	System.out.println("fetching");
        return jdbcTemplate.query(
        "select * from bus",
        new BeanPropertyRowMapper<>(Bus.class));
    }

    @Override
    public List<Bus> getBusByLocation(
            String location) {

        return jdbcTemplate.query(
        "select * from bus where location=?",
        new BeanPropertyRowMapper<>(Bus.class),
        location);
    }
}