create database if not exists feedback_db;

use feedback_db;

create table if not exists feedback(
    id bigint AUTO_INCREMENT primary key,
    user_name varchar(100) not null,
    message varchar(500) not null,
    rating int not null,
    status varchar(20) not null
);