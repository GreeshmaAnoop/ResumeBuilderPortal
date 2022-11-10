using Microsoft.AspNetCore.Mvc;
using ResumeDocumentParser;
using System.Collections.Generic;
using System.Net.Http.Json;
using System.Linq;
using System.Text.Json.Serialization;
using Newtonsoft.Json;
using System.IO;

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
            profile.FirstName = resumePortalModel.FirstName;
            profile.MiddleName = resumePortalModel.MiddleName;
            profile.LastName = resumePortalModel.LastName;
            profile.Designation = resumePortalModel.Designation;
            if (!string.IsNullOrEmpty(resumePortalModel.EducationInfo))
                profile.EducationDetails = JsonConvert.DeserializeObject<ICollection<ResumeDocumentParser.Education>>(resumePortalModel.EducationInfo);
            if (!string.IsNullOrEmpty(resumePortalModel.ProfileImage))
                profile.ProfileImage = resumePortalModel.ProfileImage.Split(',')[1];
            profile.Description = resumePortalModel.Description;
            profile.Platforms = resumePortalModel.Platforms;
            profile.Specialization = resumePortalModel.Specialization;
            profile.Technologies = resumePortalModel.Technologies;
            profile.KeySkills = resumePortalModel.KeySkills;

            if (!string.IsNullOrEmpty(resumePortalModel.EmploymentInfo))
                profile.Employers = JsonConvert.DeserializeObject<ICollection<ResumeDocumentParser.Employer>>(resumePortalModel.EmploymentInfo);
            if (!string.IsNullOrEmpty(resumePortalModel.ProjectInfo))
                profile.Projects = JsonConvert.DeserializeObject<ICollection<ResumeDocumentParser.Project>>(resumePortalModel.ProjectInfo);
            if (!string.IsNullOrEmpty(resumePortalModel.CertificationInfo))
                profile.Certifications = JsonConvert.DeserializeObject<ICollection<ResumeDocumentParser.Certification>>(resumePortalModel.CertificationInfo);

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
