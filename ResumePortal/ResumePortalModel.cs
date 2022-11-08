using Microsoft.Office.Interop.Word;
using ResumeDocumentParser;
using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;

namespace ResumePortal
{
    public class ResumePortalModel
    {
        public string FirstName { get; set; }
        public string MiddleName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public int Phone { get; set; }
        public string Designation { get; set; }
        public bool Gender { get; set; }
        public string Aadhar { get; set; }
        public string PANNumber { get; set; }
        public string Passport { get; set; }
        public string AddressLine1 { get; set; }
        public string AdderssLine2 { get; set; }
        public string PostalCode { get; set; }
        public string DOB { get; set; }
        public string City { get; set; }
        public string Nationality { get; set; }
        public string Technologies { get; set; }
        public string Platforms { get; set; }
        public string Specialization { get; set; }
        public string Certifications { get; set; }
        public string EducationInfo { get; set; }
        public string EmploymentInfo { get; set; }
        public string ProjectInfo { get; set; }
        public ICollection<Experience> Experience { get; set; } = new ObservableCollection<Experience>();
        public ICollection<Education> EducationDetails { get; set; } = new ObservableCollection<Education>();
        public string ProfileImage { get; set; }
        public string Description { get; set; }
    }

    public class Experience
    {
        public Experience()
        {
            Projects = new ObservableCollection<Project>();
        }
        public string CompanyName { get; set; }
        public string Designation { get; set; }
        public DateTime FromDate { get; set; }
        public DateTime ToDate { get; set; }
        public ICollection<Project> Projects { get; set; }
    }

    public class Project
    {
        public Project()
        {
            Responsibilities = new ObservableCollection<string>();
        }
        public string Name { get; set; }
        public DateTime FromDate { get; set; }
        public DateTime ToDate { get; set; }
        public string Description { get; set; }
        public ICollection<string> Responsibilities { get; set; }
    }

    public class Education
    {
        public string Discipline { get; set; }
        public string School { get; set; }
        public string Place { get; set; }
        public string StartDate { get; set; }
        public string EndDate { get; set; }
        public float Percentage { get; set; }
        public string GradeType { get; set; }
    }
}
