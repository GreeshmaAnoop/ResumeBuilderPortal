using System.Collections.ObjectModel;

namespace ResumeDocumentParser
{
    public class Profile
    {
        public string? FirstName { get; set; }
        public string? MiddleName { get; set; }
        public string? LastName { get; set; }
        public string? CompanyEmail { get; set; }
        public string? Designation { get; set; }
        public string Description { get; set; }
        public bool Gender { get; set; }
        public string City { get; set; }
        public string Nationality { get; set; }
        public string Technologies { get; set; }
        public string Platforms { get; set; }
        public string Specialization { get; set; }
        public string Tools { get; set; }
        public string Domains { get; set; }
        public string Others { get; set; }        
        public ICollection<Employer> Employers { get; set; } = new ObservableCollection<Employer>();
        public ICollection<Project> Projects { get; set; } = new ObservableCollection<Project>();
        public ICollection<Education> EducationDetails { get; set; } = new ObservableCollection<Education>();
        public string? ProfileImage { get; set; }
        public string KeySkills { get; set; }
        public ICollection<Certification> Certifications { get; set; } = new ObservableCollection<Certification>();
    }

    public class Certification
    {
        public string Description { get; set; }
        public string Issuer { get; set; }
        public string ValidFrom { get; set; }
        public string ValidThru { get; set; }
        public bool CertificateDoesNotExpire { get; set; }
    }

    public class Employer
    {
        public string CompanyName { get; set; }
        public string Designation { get; set; }
        public string StartDate { get; set; }
        public string EndDate { get; set; }
        public bool isCurrentEmployee { get; set; }
    }

    public class Project
    {
        public string Name { get; set; }
        public string StartDate { get; set; }
        public string EndDate { get; set; }
        public string Description { get; set; }
        public string Technologies { get; set; }
        //public ICollection<string> Responsibilities { get; set; }
        public string Responsibilities { get; set; }
    }

    public class Education
    {
        public string Discipline { get; set; }
        public string School { get; set; }
        public string Place { get; set; }
        public string StartDate { get; set; }
        public string EndDate { get; set; }
        public string Percentage { get; set; }
        public string GradeType { get; set; }
    }
}
