using Microsoft.Office.Interop.Word;
using System;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text;
using static System.Net.Mime.MediaTypeNames;

namespace ResumeDocumentParser
{
    public class ResumeBuilder
    {
        readonly string _resumeTemplate;
        Microsoft.Office.Interop.Word.Application wordApp;
        Microsoft.Office.Interop.Word.Document wordDoc;
        Profile _profile;


        public ResumeBuilder(Profile profile)
        {
            Directory.SetCurrentDirectory(AppDomain.CurrentDomain.BaseDirectory);
            string _resumeTemplate = Path.Combine(Directory.GetCurrentDirectory(), @"Devon_Resume_Template.dotx");

            _profile = profile;

            // InitializeWordObjects
            wordApp = new Microsoft.Office.Interop.Word.Application { Visible = false };
            //Creating new word document based on the template.
            wordDoc = wordApp.Documents.Add(_resumeTemplate);
        }

        public FileStream createResume()
        {
            try
            {
                object missing = System.Reflection.Missing.Value;

                // add the profile photo  
                if (!string.IsNullOrEmpty(_profile.ProfileImage))
                    addProfilePhoto(_profile.ProfileImage);

                // add the profile Name
                addProfileName(_profile.FirstName + " " + (string.IsNullOrEmpty(_profile.MiddleName) ? "" : (_profile.MiddleName + " ")) + _profile.LastName);
                // add the Role name
                addRoleName(_profile.Designation);
                // add profile Description
                addProfileDescription(_profile.Description);

                // add Key skills and Activities
                if (!string.IsNullOrEmpty(_profile.KeySkills))
                {
                    var keySkillslist = _profile.KeySkills.Split(',').ToList();
                    addkeySkills(keySkillslist);
                }

                // add the employer details
                addEmployers(_profile.Employers);

                // add skills      
                addSkills();

                // add Projects - Roles and Responsibilities
                addProjectExperience(_profile.Projects);

                // add Education 
                addEducationDetails(_profile.EducationDetails);

                if (_profile.Certifications != null)
                    addCertifications(_profile.Certifications);

                // save the doc file
                //string fileName = _profile.FirstName + (_profile.MiddleName ?? "") + (_profile.LastName ?? "") + "_Resume";
                string fileName = "ResumeDoc";
                string outputFile = AppDomain.CurrentDomain.BaseDirectory + fileName + ".docx";
                wordDoc.SaveAs(FileName: outputFile);

                // quit word 
                wordDoc.Close(ref missing, ref missing, ref missing);
                wordApp.Quit(ref missing, ref missing, ref missing);

                // convert to stream and return it
                FileStream stream = new FileStream((string)outputFile, FileMode.Open);
                //File.Delete(outputFile);
                return stream;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        private void addCertifications(ICollection<Certification> certifications)
        {
            var range = wordDoc.Bookmarks["Certification"].Range;
            if (certifications != null)
            {

                range.InsertAfter("Certification:");
                range.Font.Bold = Convert.ToInt32(true);
                range.Font.Size = 12;
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter("\r\n");
                foreach (var certificate in certifications)
                {
                    range.InsertAfter(certificate.Description);
                    range.InsertAfter(String.IsNullOrEmpty(certificate.Issuer) ? "," : (", " + certificate.Issuer + ", "));
                    range.InsertAfter("Validity: ");
                    if(certificate.CertificateDoesNotExpire)
                        range.InsertAfter("Doesn't Expire");
                    else
                        range.InsertAfter(certificate.ValidFrom + " - " + certificate.ValidThru);
                    range.Font.Bold = Convert.ToInt32(false);
                    range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                    range.InsertAfter("\r\n");
                    range.ListFormat.ApplyBulletDefault(Microsoft.Office.Interop.Word.WdDefaultListBehavior.wdWord10ListBehavior);
                }
            }
        }

        private void addEducationDetails(ICollection<Education> educationList)
        {
            var range = wordDoc.Bookmarks["Education"].Range;
            if (educationList != null)
            {
                foreach (var e in educationList)
                {
                    range.InsertAfter(e.Discipline);
                    range.Font.Bold = Convert.ToInt32(true);
                    range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                    range.InsertAfter(String.IsNullOrEmpty(e.School) ? "" : ", " + e.School);
                    range.InsertAfter(String.IsNullOrEmpty(e.Place) ? "" : ", " + e.Place);
                    range.InsertAfter(", From: " + e.StartDate + " - To: " + e.EndDate);
                    range.InsertAfter(", " + e.Percentage.ToString() + " " + (e.GradeType == "Percentage" ? "%" : e.GradeType));
                    //range.InsertAfter(e.StartDate.ToString("MMM") + " " + e.StartDate.ToString("yyyy") + " - " + e.EndDate.ToString("MMM") + " " + e.End.ToString("yyyy"));
                    range.Font.Bold = Convert.ToInt32(false);
                    range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                    range.InsertAfter("\r\n");
                    range.ListFormat.ApplyBulletDefault(Microsoft.Office.Interop.Word.WdDefaultListBehavior.wdWord10ListBehavior);

                }
            }
        }

        private void addEmployers(ICollection<Employer> employerslist)
        {
            var range = wordDoc.Bookmarks["Employers"].Range;
            if (employerslist != null)
                foreach (var emp in employerslist)
                {
                    range.InsertAfter(emp.CompanyName);
                    range.Font.Bold = Convert.ToInt32(true);
                    range.Collapse(WdCollapseDirection.wdCollapseEnd);
                    range.InsertAfter("\r\n");
                    range.InsertAfter(emp.Designation + ", ");
                    if(emp.isCurrentEmployee)
                    {
                        emp.EndDate = "Current";
                    }
                    range.InsertAfter("From: " + emp.StartDate + " - To: " + emp.EndDate);
                    range.Font.Bold = Convert.ToInt32(false);
                    range.Collapse(WdCollapseDirection.wdCollapseEnd);
                    range.InsertAfter("\r\n");
                    range.InsertAfter("\r\n");
                }
        }
        private void addProjectExperience(ICollection<Project> projects)
        {
            var range = wordDoc.Bookmarks["Projects"].Range;

            if (projects.Count > 0)
            {

                foreach (var project in projects)
                {
                    range.InsertAfter("Project: ");
                    range.Font.Bold = Convert.ToInt32(true);
                    range.Font.Size = 10;
                    range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                    range.InsertAfter(project.Name);
                    range.Font.Bold = Convert.ToInt32(false);
                    range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);


                    range.InsertAfter("\r\n");
                    range.InsertAfter("Description: ");
                    range.Font.Size = 10;
                    range.Font.Bold = Convert.ToInt32(true);
                    range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                    range.InsertAfter(project.Description);
                    range.Font.Bold = Convert.ToInt32(false);
                    range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);

                    range.InsertAfter("\r\n");
                    range.InsertAfter("Responsibilities: " + "\r\n");
                    range.Font.Size = 10;
                    range.Font.Bold = Convert.ToInt32(true);
                    range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);


                    //foreach (var r in project.Responsibilities)
                    //{
                    //    range.InsertAfter(r);
                    //    range.InsertParagraphAfter();
                    //}

                    range.InsertAfter(project.Responsibilities);
                    range.InsertParagraphAfter();


                    //range.ListFormat.ApplyBulletDefault(Microsoft.Office.Interop.Word.WdDefaultListBehavior.wdWord10ListBehavior);
                    range.Font.Bold = Convert.ToInt32(false);
                    range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                    range.InsertAfter("\r\n");

                }


            }
        }

        private void addSkills()
        {
            var range = wordDoc.Bookmarks["TechnicalSkill"].Range;
            if (!string.IsNullOrEmpty(_profile.Technologies))
            {
                range.InsertAfter("Technologies: ");
                range.Font.Bold = Convert.ToInt32(true);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter(_profile.Technologies);
                range.Font.Bold = Convert.ToInt32(false);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter("\r\n");
            }
            if (!string.IsNullOrEmpty(_profile.Specialization))
            {
                range.InsertAfter("Specialization: ");
                range.Font.Bold = Convert.ToInt32(true);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter(_profile.Specialization);
                range.Font.Bold = Convert.ToInt32(false);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter("\r\n");
            }
            if (!string.IsNullOrEmpty(_profile.Platforms))
            {
                range.InsertAfter("Platforms: ");
                range.Font.Bold = Convert.ToInt32(true);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter(_profile.Platforms);
                range.Font.Bold = Convert.ToInt32(false);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter("\r\n");
            }
            if (!string.IsNullOrEmpty(_profile.Tools))
            {
                range.InsertAfter("Tools: ");
                range.Font.Bold = Convert.ToInt32(true);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter(_profile.Tools);
                range.Font.Bold = Convert.ToInt32(false);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter("\r\n");
            }
            if (!string.IsNullOrEmpty(_profile.Domains))
            {
                range.InsertAfter("Domains: ");
                range.Font.Bold = Convert.ToInt32(true);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter(_profile.Domains);
                range.Font.Bold = Convert.ToInt32(false);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter("\r\n");
            }
            if (!string.IsNullOrEmpty(_profile.Others))
            {
                range.InsertAfter("Others: ");
                range.Font.Bold = Convert.ToInt32(true);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter(_profile.Others);
                range.Font.Bold = Convert.ToInt32(false);
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                range.InsertAfter("\r\n");
            }


        }

        private void addkeySkills(List<string> skills)
        {
            var range = wordDoc.Bookmarks["KeySkills"].Range;
            if (skills != null)
            {
                range.Collapse(Microsoft.Office.Interop.Word.WdCollapseDirection.wdCollapseEnd);
                for (int i = 0; i < skills.Count; ++i)
                {
                    range.InsertAfter(skills[i]);
                    range.InsertParagraphAfter();
                }
                range.ListFormat.ApplyBulletDefault(Microsoft.Office.Interop.Word.WdDefaultListBehavior.wdWord10ListBehavior);
            }
        }

        private void addProfileName(string name)
        {
            wordDoc.Bookmarks["Name"].Range.Text = name;
        }

        private void addRoleName(string role)
        {
            wordDoc.Bookmarks["RoleTitle"].Range.Text = role;
        }

        private void addProfileDescription(string description)
        {
            wordDoc.Bookmarks["Description"].Range.Text = description;
        }

        private void addProfilePhoto(string profileImageBase64)
        {
            var tempPhoto = AppDomain.CurrentDomain.BaseDirectory + _profile.FirstName + _profile.LastName + ".png";
            var bytes = Convert.FromBase64String(profileImageBase64);
            using (var imageFile = new FileStream(tempPhoto, FileMode.Create))
            {
                imageFile.Write(bytes, 0, bytes.Length);
                imageFile.Flush();

            }

            wordDoc.Bookmarks["Photo"].Range.InlineShapes.AddPicture(tempPhoto, false, true);
            File.Delete(tempPhoto);
        }
    }
}