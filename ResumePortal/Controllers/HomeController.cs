using Microsoft.AspNetCore.Mvc;
using ResumeDocumentParser;
using System.Collections.Generic;
using Newtonsoft.Json;
using System.IO;
using System.Collections.ObjectModel;
using System;

namespace ResumePortal.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Index(ResumePortalModel resumePortalModel)
        {
            Profile profile = new Profile();
            ICollection<ResumeDocumentParser.Education> educations = new ObservableCollection<ResumeDocumentParser.Education>();
            ICollection<Employer> employers = new ObservableCollection<Employer>();
            ICollection<ResumeDocumentParser.Project> projects = new ObservableCollection<ResumeDocumentParser.Project>();
            ICollection<Certification> certifications = new ObservableCollection<Certification>();
            profile.FirstName = resumePortalModel.FirstName;
            profile.MiddleName = resumePortalModel.MiddleName;
            profile.LastName = resumePortalModel.LastName;
            profile.Designation = resumePortalModel.Designation;

            if (!string.IsNullOrEmpty(resumePortalModel.EducationInfo))
                educations = JsonConvert.DeserializeObject<ICollection<ResumeDocumentParser.Education>>(resumePortalModel.EducationInfo);

            if (educations != null)
            {
                foreach (var data in educations)
                {
                    profile.EducationDetails.Add(new ResumeDocumentParser.Education()
                    {
                        Discipline = data.Discipline,
                        EndDate = Convert.ToDateTime(data.EndDate).ToString("MMM yyyy"),
                        GradeType = data.GradeType,
                        Percentage = data.Percentage,
                        School = data.School,
                        StartDate = Convert.ToDateTime(data.StartDate).ToString("MMM yyyy")
                    });
                }
            }

            if (!string.IsNullOrEmpty(resumePortalModel.ProfileImage))
                profile.ProfileImage = resumePortalModel.ProfileImage.Split(',')[1];

            profile.Description = resumePortalModel.Description;
            profile.Platforms = resumePortalModel.Platforms;
            profile.Specialization = resumePortalModel.Specialization;
            profile.Technologies = resumePortalModel.Technologies;
            profile.KeySkills = resumePortalModel.KeySkills;

            if (!string.IsNullOrEmpty(resumePortalModel.EmploymentInfo))
                employers = JsonConvert.DeserializeObject<ICollection<Employer>>(resumePortalModel.EmploymentInfo);

            if (employers != null)
            {
                foreach (var data in employers)
                {
                    profile.Employers.Add(new ResumeDocumentParser.Employer()
                    {
                        CompanyName = data.CompanyName,
                        Designation = data.Designation,
                        StartDate = Convert.ToDateTime(data.StartDate).ToString("MMM yyyy"),
                        isCurrentEmployee = data.CurrentEmployer,                        
                        EndDate = data.CurrentEmployer?"":Convert.ToDateTime(data.EndDate).ToString("MMM yyyy")
                    });
                }
            }

            if (!string.IsNullOrEmpty(resumePortalModel.ProjectInfo))
                projects = JsonConvert.DeserializeObject<ICollection<ResumeDocumentParser.Project>>(resumePortalModel.ProjectInfo);

            if (projects != null)
            {
                foreach (var data in projects)
                {
                    profile.Projects.Add(new ResumeDocumentParser.Project()
                    {
                        Description = data.Description,
                        Responsibilities = data.Responsibilities,
                        Name = data.Name,
                        Technologies = data.Technologies,
                        StartDate = Convert.ToDateTime(data.StartDate).ToString("MMM yyyy"),
                        EndDate = Convert.ToDateTime(data.EndDate).ToString("MMM yyyy")
                    });
                }
            }

            if (!string.IsNullOrEmpty(resumePortalModel.CertificationInfo))
                certifications = JsonConvert.DeserializeObject<ICollection<Certification>>(resumePortalModel.CertificationInfo);

            if (certifications != null)
            {
                foreach (var data in certifications)
                {
                    profile.Certifications.Add(new ResumeDocumentParser.Certification()
                    {
                        Description = data.Description,
                        Issuer = data.Issuer,
                        ValidFrom = Convert.ToDateTime(data.ValidFrom).ToString("MMM yyyy"),
                        CertificateDoesNotExpire = data.CertificateDoesNotExpire,
                        ValidThru = data.CertificateDoesNotExpire?"":Convert.ToDateTime(data.ValidThru).ToString("MMM yyyy"),
                    });
                }
            }

            ResumeBuilder resumeBuilder = new ResumeBuilder(profile);
            FileStream fs = resumeBuilder.createResume();
            return new FileStreamResult(fs, "application/vnd.ms-word")
            {
                FileDownloadName = profile.FirstName + (profile.MiddleName ?? "") + (profile.LastName ?? "") + "_Resume.docx"
            };
            //return View("Index");
        }
    }
}
