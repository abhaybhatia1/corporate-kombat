package com.bus.dao;

import java.util.List;

import com.bus.model.Bus;

public interface BusDAO {

    void saveBus(Bus bus);

    List<Bus> getAllBuses();

    List<Bus> getBusByLocation(String location);

}