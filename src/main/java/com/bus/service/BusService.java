package com.bus.service;

import java.util.List;

import com.bus.model.Bus;

public interface BusService {

    void saveBus(Bus bus);

    List<Bus> getAllBuses();

    List<Bus> getBusByLocation(String location);

}