using System.Collections.ObjectModel;

namespace ResumeDocumentParser
{
    public class Profile
    {
        public string FirstName { get; set; }

        public string MiddleName { get; set; }
        public string LastName { get; set; }
        public string CompanyEmail { get; set; }
        public string Designation { get; set; }
        public string Description { get; set; }
        public bool Gender { get; set; }
        public string City { get; set; }
        public string Nationality { get; set; }
        public string Technologies { get; set; }
        public string Platforms { get; set; }
        public string Specialization { get; set; }
        public string Certifications { get; set; }
        public ICollection<Employment> Employments { get; set; } = new ObservableCollection<Employment>();
        public ICollection<Education> EducationDetails { get; set; } = new ObservableCollection<Education>();
        public string ProfileImage { get; set; }
    }

    public class Employment
    {
        public Employment()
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
        public int Percentage { get; set; }
    }
}
