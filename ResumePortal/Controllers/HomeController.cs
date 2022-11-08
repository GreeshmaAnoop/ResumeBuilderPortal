using Microsoft.AspNetCore.Mvc;
using ResumeDocumentParser;
using System.Collections.Generic;
using System.Net.Http.Json;
using System.Linq;
using System.Text.Json.Serialization;
using Newtonsoft.Json;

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
            Profile portal = new Profile();
            portal.FirstName = resumePortalModel.FirstName;
            portal.LastName = resumePortalModel.LastName;
            portal.Designation = resumePortalModel.Designation;
            if (!string.IsNullOrEmpty(resumePortalModel.EducationInfo))
                portal.EducationDetails = JsonConvert.DeserializeObject<ICollection<ResumeDocumentParser.Education>>(resumePortalModel.EducationInfo);
            if (!string.IsNullOrEmpty(portal.ProfileImage))
                portal.ProfileImage = resumePortalModel.ProfileImage.Split(',')[1];
            portal.Description = resumePortalModel.Description;
            portal.Platforms = resumePortalModel.Platforms;
            portal.Specialization = resumePortalModel.Specialization;   
            portal.Technologies = resumePortalModel.Technologies;


            ResumeBuilder resumeBuilder = new ResumeBuilder(portal);
            resumeBuilder.createResume();
            return View("Index");
        }
    }
}
