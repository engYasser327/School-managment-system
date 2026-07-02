CREATE DATABASE AlFalaaxSchoolDB;
USE AlFalaaxSchoolDB;

-- Teachers Table
CREATE TABLE Teachers (
    TeacherId INT PRIMARY KEY IDENTITY(100,1) ,
    FullName VARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE,
    Phone VARCHAR(20),
    Specialization VARCHAR(100)
);
drop table Teachers

-- Classes Table
CREATE TABLE Classes (
    ClassId INT PRIMARY KEY IDENTITY(1,1),
    ClassName VARCHAR(50) NOT NULL,
    TeacherId INT,
    FOREIGN KEY (TeacherId) REFERENCES Teachers(TeacherId)
);
ALTER TABLE Classes
ADD Room NVARCHAR(50);

UPDATE Classes
SET Room = 'Room 101'
WHERE ClassId = 3;

UPDATE Classes
SET Room = 'Room 102'
WHERE ClassId = 4;

 drop table Classes
-- Students Table
CREATE TABLE Students (
    StudentId INT PRIMARY KEY IDENTITY(1,1),
    FullName NVARCHAR(100),
    Email NVARCHAR(100),
    Phone NVARCHAR(20),
    Gender NVARCHAR(20),
    Statuses NVARCHAR(20) default 'Active',
    ClassId INT,
    FOREIGN KEY (ClassId) REFERENCES Classes(ClassId)
);
select *from Students
drop table Students

-- Enrollments Table
CREATE TABLE Enrollments (
    EnrollmentId INT PRIMARY KEY IDENTITY(1,1),
    StudentId INT NOT NULL,
    ClassId INT NOT NULL,
    EnrollmentDate DATE DEFAULT Getdate(),
    Statuses varchar(50) default 'Enrolled' ,
    FOREIGN KEY (StudentId) REFERENCES Students(StudentId),
    FOREIGN KEY (ClassId) REFERENCES Classes(ClassId)
	ON DELETE CASCADE
);
drop table Enrollments

CREATE TABLE Users (
  UserId INT IDENTITY(1,1) PRIMARY KEY,
  Username VARCHAR(100),
  Email VARCHAR(100),
  Password VARCHAR(100)
);

INSERT INTO Users (Username, Email, Password)
VALUES ('ahmed', 'ahmed@gmail.com', 'ahmed123');

INSERT INTO Teachers ( FullName, Email, Phone, Specialization)
VALUES
('Ahmed Ali', 'ahmed@alfalaax.com', '0612345678', 'Mathematics'),
('Fatima Hassan', 'fatima@alfalaax.com', '0612345679', 'English');

select *from Teachers

INSERT INTO Classes (ClassName, TeacherId)
VALUES
('Grade 10-A', 100),
('Grade 10-B', 101);


INSERT INTO Students (FullName, Email, Phone, Gender, statuses , ClassId)
VALUES
( 'Yasser Iiban', 'yasser@gmail.com', '0611111111', 'Male', 'Active'  ,3),
('Mohamed Noor', 'mohamed@gmail.com', '0612222222', 'Male','InActive' , 4);

INSERT INTO Enrollments ( StudentId, ClassId)
VALUES
( 2, 3),
( 4, 4)

select *from Classes
select *from Students
SELECT 
    s.StudentId,
    s.FullName,
    s.Email,
    s.Phone,
    s.Gender,
    s.Statuses,
    s.ClassId,
    c.ClassName
FROM Students s
LEFT JOIN Classes c 
    ON s.ClassId = c.ClassId;