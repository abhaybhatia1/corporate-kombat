package com.bus.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bus.dao.BusDAO;
import com.bus.model.Bus;

@Service
public class BusServiceImpl
implements BusService {

    @Autowired
    BusDAO dao;

    @Override
    public void saveBus(Bus bus) {
        dao.saveBus(bus);
    }

    @Override
    public List<Bus> getAllBuses() {
        return dao.getAllBuses();
    }

    @Override
    public List<Bus> getBusByLocation(
            String location) {

        return dao.getBusByLocation(location);
    }
}