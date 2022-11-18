var educationInfo = [];
var projectInfo = [];
var employmentInfo = [];
var certificationInfo = [];

$(document).ready(function () {
    $('.cropme').simpleCropper();
    $("#lnkRemoveImage").on("click", function () {
        $("#imgProfile").remove();
        $("#hdnProfileImage").val();

        var buttons = document.getElementById("profilePhoto");
        buttons.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="camera w-5 text-gray-400"><path fill-rule="evenodd" d="M4 5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1.586a1 1 0 0 1-.707-.293l-1.121-1.121A2 2 0 0 0 11.172 3H8.828a2 2 0 0 0-1.414.586L6.293 4.707A1 1 0 0 1 5.586 5H4zm6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" clip-rule="evenodd"></path></svg>';
    });
    educationInfo.push({ discipline: "", school: "", startdate: "", enddate: "", gradetype: "", percentage: "" });
    employmentInfo.push({ companyName: "", designation: "", startdate: "", enddate: "", currentEmployer: "" });
    projectInfo.push({ name: "", startDate: "", endDate: "", description: "", responsibilities: "", technologies: "" });
    certificationInfo.push({ description: "", issuer: "", validFrom: "", validThru: "", certificateDoesNotExpire: "" });
    $('.datepicker').datepicker({ dateFormat: "dd-mm-yy", maxDate: new Date() });
    $('#txtCertificationValidThru_1').datepicker({ dateFormat: "dd-mm-yy" });
});

function submitForm() {
    // Get the first form with the name
    // Usually the form name is not repeated
    // but duplicate names are possible in HTML
    // Therefore to work around the issue, enforce the correct index
    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    var form = document.querySelectorAll('.needs-validation');

    // Loop over them and prevent submission
    Array.prototype.slice.call(form)
        .forEach(function (form) {
            form.addEventListener('submit', function (event) {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                else {
                    $("#btnSubmit").attr('disabled', 'disabled');
                    form.submit();// Submit the form
                    form.reset();// Reset all form data
                }
                form.classList.add('was-validated')
            }, false)
        });
}

//***Education details Start***//
function getEducation(serial) {
    let educationval = $("#txtEducation" + serial).val();
    educationInfo[serial - 1].discipline = educationval;
    $("#educationdata").val(JSON.stringify(educationInfo));
}

function getSchool(serial) {
    let school = $("#txtSchool" + serial).val();
    educationInfo[serial - 1].school = school;
    $("#educationdata").val(JSON.stringify(educationInfo));
}

function getStartDate(serial) {
    let startdate = $("#txtStartMonth_" + serial).val();
    //educationInfo[serial - 1].startdate = startdate;
    //$("#educationdata").val(JSON.stringify(educationInfo));
    if ($("#txtEndMonth_" + serial).val() != "" && $("#txtEndMonth_" + serial).val() != null) {
        if (new Date(startdate) > new Date($("#txtEndMonth_" + serial).val())) {
            alert("Start date cannot be greater then end date.");
            $("#txtStartMonth_" + serial).val("");
        }
        else {
            educationInfo[serial - 1].startdate = startdate;
            $("#educationdata").val(JSON.stringify(educationInfo));
        }
    }
}

function getEndDate(serial) {
    let enddate = $("#txtEndMonth_" + serial).val();
    educationInfo[serial - 1].enddate = enddate;
    $("#educationdata").val(JSON.stringify(educationInfo));
}

function getPercetange(serial) {
    let percentage = $("#txtPrecentage" + serial).val();
    educationInfo[serial - 1].percentage = percentage;
    $("#educationdata").val(JSON.stringify(educationInfo));
}

function getGrade(serial) {
    let grade = $("#ddlGradeType" + serial).val();
    educationInfo[serial - 1].gradetype = grade;
    $("#educationdata").val(JSON.stringify(educationInfo));
}

function addEducationRow(index) {
    var count = $('#tblEducation tr').length - 1;
    $("#tbdEducation").append('<tr id="rowid' + (count + 1) + '" class="col-md-12 row"><td class="col-md-2 mt-3"><div><input type="hidden" id="hdnRowSerial" class="hdnRowSerial" value="' + (count + 1) + '"> <input type="text" autocomplete="off" id="txtEducation' + (count + 1) + '" class="form-control " onblur="getEducation(' + (count + 1) + ')" required></div></td><td class="col-md-2 mt-3"><div><input type="text" autocomplete="off" id="txtSchool' + (count + 1) + '" class="form-control " onblur="getSchool(' + (count + 1) + ')" required></div></td><td class="col-md-1 mt-3" style="width: 12.499999995%"><div><input type="text" autocomplete="off" id="txtStartMonth_' + (count + 1) + '" class="form-control  datepicker" onchange="getStartDate(' + (count + 1) + ')"></div></td><td class="col-md-1 mt-3" style="width: 12.499999995%" required><div><input type="text" autocomplete="off" id="txtEndMonth_' + (count + 1) + '" class="form-control  datepicker" onchange="getEndDate(' + (count + 1) + ')" required></div></td><td class="col-md-1 mt-3" style="width: 12.499999995%"><div class="form-group"><select name="cars" id="ddlGradeType' + (count + 1) + '" class="form-control" onchange="getGrade(' + (count + 1) + ')"><option value="">--Select--</option><option value="CGPA">CGPA</option><option value="Percentage">Percentage</option><option value="Grade">Grade</option></select></div></td><td class="col-md-1 mt-3" style="width: 12.499999995%"><div><input type="text" autocomplete="off" id="txtPrecentage' + (count + 1) + '" class="form-control " onblur="getPercetange(' + (count + 1) + ')"></div></td><td class="col-md-2 mt-3"><div><input type="button" value="Add" class="btn btn-primary" style="float: left;" onclick="addEducationRow(' + (count + 1) + ')">&nbsp &nbsp<input type="button" value="Remove" class="btn btn-primary" onclick="removeEducationRow(' + (count + 1) + ')"></div></td></tr>');
    educationInfo.push({ discipline: "", school: "", startdate: "", enddate: "", gradetype: "", percentage: "" });
    $("#educationdata").val(JSON.stringify(educationInfo));

    $('#txtStartMonth_' + (count + 1)).datepicker({ dateFormat: "dd-mm-yy", maxDate: new Date() });
    $('#txtEndMonth_' + (count + 1)).datepicker({ dateFormat: "dd-mm-yy", maxDate: new Date() });
}

function removeEducationRow(serial) {
    educationInfo.splice(serial - 1);
    $("#educationdata").val(JSON.stringify(educationInfo));
    document.getElementById("rowid" + serial).remove();
}
//***Education details End***//

//***Employment details Start***//
function addEmploymentRow(index) {
    var count = $('#tblEmployement tr').length;
    $("#tbdEmployement").append('<tr id="emprow' + (count + 1) + '" class="col-md-12 row"><td class="col-md-3"><div><label for="txtCompany' + (count + 1) + '" class="form-label">Organization:</label><input type="text" autocomplete="off" id="txtCompany' + (count + 1) + '" class="form-control" onblur="getCompany(' + (count + 1) + ')" required></div></td><td class="col-md-3"><div><label for="txtDesignation' + (count + 1) + '" class="form-label">Designation:</label><input type="text" autocomplete="off" id="txtDesignation' + (count + 1) + '" class="form-control" onblur="getDesignation(' + (count + 1) + ')" required></div></td><td class="col-md-2"><div><label for="txtCompanyStartDate_' + (count + 1) + '" class="form-label">Start Date:</label><input type="text" autocomplete="off" id="txtCompanyStartDate_' + (count + 1) + '" class="form-control" onchange="getEmploymentStartDate(' + (count + 1) + ')" required></div></td><td class="col-md-2"><div><label for="txtCompanyEndDate_' + (count + 1) + '" class="form-label">End Date:</label><input type="text" autocomplete="off" id="txtCompanyEndDate_' + (count + 1) + '" class="form-control" onchange="getEmploymentEndDate(' + (count + 1) + ')" required></div></td><td class="col-md-2"><div><br><input type="button" value="Add" id="btnoptions" style="float:left;margin-top:.5rem!important" class="btn btn-primary" onclick="addEmploymentRow()">&nbsp &nbsp<input type="button" value="Remove" class="btn btn-primary" onclick="removeEmploymentRow(' + (count + 1) + ')" style="margin-top:.5rem!important"></div></td></tr>');
    employmentInfo.push({ companyName: "", designation: "", startdate: "", enddate: "", currentEmployer: "" });
    $("#employmentdata").val(JSON.stringify(employmentInfo));

    $('#txtCompanyStartDate_' + (count + 1)).datepicker({ dateFormat: "dd-mm-yy", maxDate: new Date() });
    $('#txtCompanyEndDate_' + (count + 1)).datepicker({ dateFormat: "dd-mm-yy", maxDate: new Date() });
}

function removeEmploymentRow(serial) {
    employmentInfo.splice(serial - 1);
    $("#employmentdata").val(JSON.stringify(employmentInfo));
    document.getElementById("emprow" + serial).remove();
}

function getCompany(serial) {
    let company = $("#txtCompany" + serial).val();
    employmentInfo[serial - 1].companyName = company;
    $("#employmentdata").val(JSON.stringify(employmentInfo));
}

function getDesignation(serial) {
    let designation = $("#txtDesignation" + serial).val();
    employmentInfo[serial - 1].designation = designation;
    $("#employmentdata").val(JSON.stringify(employmentInfo));
}

function getEmploymentStartDate(serial) {
    let startdate = $("#txtCompanyStartDate_" + serial).val();
    employmentInfo[serial - 1].startdate = startdate;
    $("#employmentdata").val(JSON.stringify(employmentInfo));
}

function getEmploymentEndDate(serial) {
    let enddate = $("#txtCompanyEndDate_" + serial).val();
    employmentInfo[serial - 1].enddate = enddate;
    $("#employmentdata").val(JSON.stringify(employmentInfo));
}

function getCurrentEmployer(serial) {
    let currentEmployer = $("#chkCurrentEmployer_" + serial).val();
    employmentInfo[serial - 1].currentEmployer = currentEmployer;
    if ($("#chkCurrentEmployer_" + serial).is(":checked")) {
        employmentInfo[serial - 1].enddate = "";
        $("#txtCompanyEndDate_" + serial).val("");
        $("#txtCompanyEndDate_" + serial).attr("disabled", true);
    }
    else {
        $("#txtCompanyEndDate_" + serial).attr("disabled", false);
    }
    $("#employmentdata").val(JSON.stringify(employmentInfo));
}
//***Employment details End***//

//***Project details Start***//
function addProjectRow() {
    var count = ($('#tblProject tr').length) / 2;
    $("#tbdProject").append('<tr id="projectrow' + (count + 1) + '" class="col-md-12 row"><td class="col-md-3"><div><label for="txtProjectName' + (count + 1) + '" class="form-label">Project Name:</label><input type="text" autocomplete="off" id="txtProjectName' + (count + 1) + '" class="form-control" onblur="getProjectName(' + (count + 1) + ')" required></div></td><td class="col-md-3"><div><label for="txtProjectStartDate_' + (count + 1) + '" class="form-label">Start Date:</label><input type="text" autocomplete="off" id="txtProjectStartDate_' + (count + 1) + '" class="form-control" onchange="getProjectStartDate(' + (count + 1) + ')" required></div></td><td class="col-md-3"><div><label for="txtProjectEndDate_' + (count + 1) + '" class="form-label">End Date:</label><input type="text" autocomplete="off" id="txtProjectEndDate_' + (count + 1) + '" class="form-control" onchange="getProjectEndDate(' + (count + 1) + ')" required></div></td><td class="col-md-3"><div><br><input type="button" value="Add" id="btnoptions" style="float:left;margin-top:.5rem!important" class="btn btn-primary" onclick="addProjectRow(' + (count + 1) + ')"><input type="button" value="Remove" id="btnoptions" style="margin-top: 0.5rem !important;" class="btn btn-primary" onclick="removeProjectRow(' + (count + 1) + ')" /></div></td></tr><tr id="projectrow' + (count + 1) + '" class="col-md-12 row"><td class="col-md-4"><div><label for="txtProjectDescription' + (count + 1) + '" class="form-label">Project Description:</label><textarea class="form-control rounded-0" id="txtProjectDescription' + (count + 1) + '" onblur="getProjectDescription(' + (count + 1) + ')" required></textarea></div></td><td class="col-md-4"><div><label for="txtRoles' + (count + 1) + '" class="form-label">Roles & responsibilities:</label><textarea class="form-control rounded-0" id="txtRoles' + (count + 1) + '" onblur="getRole(' + (count + 1) + ')" required></textarea></div></td><td class="col-md-4"><div><label for="txtProjectTechnologies' + (count + 1) + '" class="form-label">Technologies:</label><textarea class="form-control rounded-0" id="txtProjectTechnologies' + (count + 1) + '" onblur="getprojectTechnologies(' + (count + 1) + ')" required></textarea></div></td></tr>');
    projectInfo.push({ name: "", startDate: "", endDate: "", description: "", responsibilities: "", technologies: "" });
    $("#projectdata").val(projectInfo);
    $('#txtProjectStartDate_' + (count + 1)).datepicker({ dateFormat: "dd-mm-yy", maxDate: new Date() });
    $('#txtProjectEndDate_' + (count + 1)).datepicker({ dateFormat: "dd-mm-yy", maxDate: new Date() });
}

function removeProjectRow(serial) {
    projectInfo.splice(serial - 1);
    $("#projectdata").val(projectInfo);
    document.getElementById("projectrow" + serial).remove();
    document.getElementById("projectrow" + serial).remove();
}

function getProjectName(serial) {
    let name = $("#txtProjectName" + serial).val();
    projectInfo[serial - 1].name = name;
    $("#projectdata").val(JSON.stringify(projectInfo));
}

function getProjectStartDate(serial) {
    let startDate = $("#txtProjectStartDate_" + serial).val();
    projectInfo[serial - 1].startDate = startDate;
    $("#projectdata").val(JSON.stringify(projectInfo));
}

function getProjectEndDate(serial) {
    let endDate = $("#txtProjectEndDate_" + serial).val();
    projectInfo[serial - 1].endDate = endDate;
    $("#projectdata").val(JSON.stringify(projectInfo));
}

function getprojectTechnologies(serial) {
    let technologies = $("#txtProjectTechnologies" + serial).val();
    projectInfo[serial - 1].technologies = technologies;
    $("#projectdata").val(JSON.stringify(projectInfo));
}

function getProjectDescription(serial) {
    let description = $("#txtProjectDescription" + serial).val();
    projectInfo[serial - 1].description = description;
    $("#projectdata").val(JSON.stringify(projectInfo));
}

function getRole(serial) {
    let responsibilities = $("#txtRoles" + serial).val();
    projectInfo[serial - 1].responsibilities = responsibilities;
    $("#projectdata").val(JSON.stringify(projectInfo));
}
//***Project details End***//

//***Certification details Start***//
function addCertificationRow(index) {
    var count = $('#tblCertification tr').length;
    $("#tbdCertification").append('<tr id="certificatiorow' + (count + 1) + '" class="col-md-12 row"><td class="col-md-2 mt-3"><div><label for="txtCertification' + (count + 1) + '" class="form-label">Certification Summary:</label><input type="text" autocomplete="off" id="txtCertification' + (count + 1) + '" class="form-control" onblur="getCertification(' + (count + 1) + ')" formnovalidate></div></td><td class="col-md-2 mt-3"><div><label for="txtIssuingAuthority' + (count + 1) + '" class="form-label">Issuing Authority:</label><input type="text" autocomplete="off" id="txtIssuingAuthority' + (count + 1) + '" class="form-control" onblur="getCertificationIssuer(' + (count + 1) + ')" formnovalidate></div></td><td class="col-md-2 mt-3"><div><label for="txtCertificationValidFrom_' + (count + 1) + '" class="form-label">Valid From:</label><input type="text" autocomplete="off" id="txtCertificationValidFrom_' + (count + 1) + '" class="form-control datepicker" onchange="getCertificationValidFrom(' + (count + 1) + ')" formnovalidate></div></td><td class="col-md-2 mt-3"><div class="form-check"><input class="form-check-input" type="checkbox" style="margin-top:25%!important" value="" id="chkCertificateExpire' + (count + 1) + '" onchange="getCertificationExpiryDetails(' + (count + 1) + ')"><label class="form-check-label" style="margin-top:22%!important" for="chkCertificateExpire' + (count + 1) + '">Doesn' + "'" + 't Expire</label ></div ></td ><td class="col-md-2 mt-3"><div><label for="txtCertificationValidThru_' + (count + 1) + '" class="form-label">Valid Thru:</label><input type="text" autocomplete="off" id="txtCertificationValidThru_' + (count + 1) + '" class="form-control datepicker" onchange="getCertificationValidThru(' + (count + 1) + ')" formnovalidate></div></td><td class="col-md-2 mt-3"><div><br><input type="button" value="Add" id="btnoptions" style="float:left;margin-top:.5rem!important" class="btn btn-primary" onclick="addCertificationRow(' + (count + 1) + ')">&nbsp &nbsp<input type="button" value="Remove" class="btn btn-primary" onclick="removeCertificationRow(' + (count + 1) + ')" style="margin-top:.5rem!important"></div></td></tr>');
    certificationInfo.push({ description: "", issuer: "", validFrom: "", validThru: "", certificateDoesNotExpire: "" });
    $("#certificationdata").val(JSON.stringify(certificationInfo));

    $('#txtCertificationValidFrom_' + (count + 1)).datepicker({ dateFormat: "dd-mm-yy", maxDate: new Date() });

    $('#txtCertificationValidThru_' + (count + 1)).datepicker({ dateFormat: "dd-mm-yy" });
}

function removeCertificationRow(serial) {
    certificationInfo.splice(serial - 1);
    $("#certificationdata").val(JSON.stringify(certificationInfo));
    document.getElementById("certificatiorow" + serial).remove();
}

function getCertification(serial) {
    let description = $("#txtCertification" + serial).val();
    certificationInfo[serial - 1].description = description;
    $("#certificationdata").val(JSON.stringify(certificationInfo));
}

function getCertificationIssuer(serial) {
    let issuer = $("#txtIssuingAuthority" + serial).val();
    certificationInfo[serial - 1].issuer = issuer;
    $("#certificationdata").val(JSON.stringify(certificationInfo));
}

function getCertificationValidFrom(serial) {
    let from = $("#txtCertificationValidFrom_" + serial).val();
    certificationInfo[serial - 1].validFrom = from;
    $("#certificationdata").val(JSON.stringify(certificationInfo));
}

function getCertificationValidThru(serial) {
    let to = $("#txtCertificationValidThru_" + serial).val();
    certificationInfo[serial - 1].validThru = to;
    $("#certificationdata").val(JSON.stringify(certificationInfo));
}

function getCertificationExpiryDetails(serial) {
    let certificateExpires = $('#chkCertificateExpire' + serial).val();
    certificationInfo[serial - 1].certificateDoesNotExpire = certificateExpires;
    if ($("#chkCertificateExpire" + serial).is(":checked")) {
        certificationInfo[serial - 1].validThru = "";
        $("#txtCertificationValidThru_" + serial).val("");
        $("#txtCertificationValidThru_" + serial).attr("disabled", true);
    }
    else {
        $("#txtCertificationValidThru_" + serial).attr("disabled", false);
    }
    $("#certificationdata").val(JSON.stringify(certificationInfo));
}
//***Certification details End***//


