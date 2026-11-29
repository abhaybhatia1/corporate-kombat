package com.bus.config;

import javax.sql.DataSource;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DriverManagerDataSource;

@Configuration
public class DatabaseConfig {
	
	@Bean
	public JdbcTemplate jdbcTemplate() {
		System.out.println("hii");

	    JdbcTemplate jdbc =
	            new JdbcTemplate(dataSource());

	    jdbc.execute(
	    "create table if not exists bus(" +
	    "busName varchar(50)," +
	    "location varchar(50)," +
	    "ticketPrice double)");
	    
		System.out.println("created");


	    return jdbc;
	}

    @Bean
    public DataSource dataSource() {

        DriverManagerDataSource ds =
                new DriverManagerDataSource();

        ds.setDriverClassName("org.h2.Driver");

        ds.setUrl("jdbc:h2:mem:busdb;DB_CLOSE_DELAY=-1");

        ds.setUsername("sa");
        ds.setPassword("");
        System.out.println(ds.getUrl());
        return ds;
    }

   
}