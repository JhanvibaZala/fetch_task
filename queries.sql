create database places;
use places;
select * from names;

create table countries(
	country_id int primary key auto_increment,
    country_name varchar(100) not null
);

select * from countries;

insert into countries (country_name)
select distinct Country from names WHERE Country <> '';

create table states(
	state_id int primary key auto_increment,
    state_name varchar(100) not null,
    country_id int not null,
    constraint fk_countries_states foreign key (country_id) references countries(country_id) on update cascade on delete cascade
);
describe states;

SELECT s.state_id AS id, s.state_name AS state_name FROM states s JOIN countries c ON s.country_id = c.country_id WHERE c.country_name = 'Australia';

select * from states;
SET FOREIGN_KEY_CHECKS = 1;
truncate table countries;

alter table names rename column `State/Region` TO State;

insert into states (state_name, country_id) 
select distinct n.State as state_name, c.country_id as country_id
FROM names n 
JOIN countries c 
ON n.Country = c.country_name
WHERE n.State <> '';

create table cities(
	city_id int primary key auto_increment,
    city_name varchar(50) not null,
    state_id int not null,
    constraint fk_cities_states foreign key (state_id) references states(state_id) on update cascade on delete cascade
);

select * from cities;

select * from names;
select * from states;

insert into cities(city_name, state_id)
select n.City, s.state_id
from names n
JOIN states s
ON n.State = s.state_name;

select c.country_name, s.state_name, ci.city_name
from countries c 
JOIN states s
ON c.country_id = s.country_id
JOIN cities ci 
ON s.state_id = ci.state_id;