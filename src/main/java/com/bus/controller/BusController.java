package com.bus.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.ui.Model;


import com.bus.model.Bus;
import com.bus.service.BusService;


@Controller
public class BusController {

    @Autowired
    BusService service;

    @GetMapping("/add")
    public String openForm() {

        return "addbus";
    }

    @PostMapping("/addbus")
    public String saveBus(Bus bus) {

        service.saveBus(bus);

        return "success";
    }

    @GetMapping("/buses")
    public String getAllBuses(Model model) {

        model.addAttribute("buses",
                service.getAllBuses());

        return "busList";
    }

    @GetMapping("/buses/{location}")
    @ResponseBody
    public List<Bus> getBusByLocation(
            @PathVariable String location) {

        return service.getBusByLocation(location);
    }
}