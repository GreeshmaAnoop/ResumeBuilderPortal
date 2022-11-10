var educationInfo = [];
var projectInfo = [];
var employmentInfo = [];
var certificationInfo = [];
$(document).ready(function () {
    $('.cropme').simpleCropper();
    $("#txtdob").datepicker();
    educationInfo.push({ discipline: "", school: "", startdate: "", enddate: "", gradetype: "", percentage: "" });
    employmentInfo.push({ companyName: "", designation: "", startdate: "", enddate: "" });
    projectInfo.push({ name: "", startDate: "", endDate: "", description: "", responsibilities: "", technologies: "" });
    certificationInfo.push({ description: "", issuer: "", validFrom: "", validThru: "'" });
    $('.datepicker').datepicker({
        changeMonth: true,
        changeYear: true,
        showButtonPanel: true,
        dateFormat: 'M yy',
        onClose: function (dateText, inst) {
            var month = $("#ui-datepicker-div .ui-datepicker-month :selected").val();
            var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
            $(this).datepicker('setDate', new Date(year, month, 1));
        }
    });
    $('.datepicker').datepicker({
        changeMonth: true,
        changeYear: true,
        showButtonPanel: true,
        dateFormat: 'M yy',
        onClose: function (dateText, inst) {
            var month = $("#ui-datepicker-div .ui-datepicker-month :selected").val();
            var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
            $(this).datepicker('setDate', new Date(year, month, 1));
        }
    });
});

function submitForm() {
    // Get the first form with the name
    // Usually the form name is not repeated
    // but duplicate names are possible in HTML
    // Therefore to work around the issue, enforce the correct index
    var frm = document.getElementById('resumeForm');
    frm.submit(); // Submit the form
    frm.reset();  // Reset all form data
    //return false; // Prevent page refresh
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
    let startdate = $("#txtStartMonth" + serial).val();
    educationInfo[serial - 1].startdate = startdate;
    $("#educationdata").val(JSON.stringify(educationInfo));
}

function getEndDate(serial) {
    let enddate = $("#txtEndMonth" + serial).val();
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
    $("#tbdEducation").append('<tr id="rowid' + (count + 1) + '" class="col-md-12 row"><td class="col-md-2 mt-3"><div><input type="hidden" id="hdnRowSerial" class="hdnRowSerial" value="' + (count + 1) + '"> <input type="text" id="txtEducation' + (count + 1) + '" class="form-control " onblur="getEducation(' + (count + 1) + ')"></div></td><td class="col-md-2 mt-3"><div><input type="text" id="txtSchool' + (count + 1) + '" class="form-control " onblur="getSchool(' + (count + 1) + ')"></div></td><td class="col-md-1 mt-3" style="width: 12.499999995%"><div><input type="text" id="txtStartMonth' + (count + 1) + '" class="form-control  datepicker" onblur="getStartDate(' + (count + 1) + ')"></div></td><td class="col-md-1 mt-3" style="width: 12.499999995%"><div><input type="text" id="txtEndMonth' + (count + 1) + '" class="form-control  datepicker" onblur="getEndDate(' + (count + 1) + ')"></div></td><td class="col-md-1 mt-3" style="width: 12.499999995%"><div class="form-group"><select name="cars" id="ddlGradeType' + (count + 1) + '" class="form-control" onchange="getGrade(' + (count + 1) + ')"><option value="">--Select--</option><option value="CGPA">CGPA</option><option value="Percentage">Percentage</option><option value="Grade">Grade</option></select></div></td><td class="col-md-1 mt-3" style="width: 12.499999995%"><div><input type="text" id="txtPrecentage' + (count + 1) + '" class="form-control " onblur="getPercetange(' + (count + 1) + ')"></div></td><td class="col-md-2 mt-3"><div><input type="button" value="Add" class="btn btn-primary" style="float: left;" onclick="addEducationRow(' + (count + 1) + ')">&nbsp &nbsp<input type="button" value="Remove" class="btn btn-primary" onclick="removeEducationRow(' + (count + 1) + ')"></div></td></tr>');
    educationInfo.push({ discipline: "", school: "", startdate: "", enddate: "", gradetype: "", percentage: "" });
    $("#educationdata").val(JSON.stringify(educationInfo));

    $('#txtStartMonth' + (count + 1)).datepicker({
        changeMonth: true,
        changeYear: true,
        showButtonPanel: true,
        dateFormat: 'M yy',
        onClose: function (dateText, inst) {
            var month = $("#ui-datepicker-div .ui-datepicker-month :selected").val();
            var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
            $(this).datepicker('setDate', new Date(year, month, 1));
        }
    });

    $('#txtEndMonth' + (count + 1)).datepicker({
        changeMonth: true,
        changeYear: true,
        showButtonPanel: true,
        dateFormat: 'M yy',
        onClose: function (dateText, inst) {
            var month = $("#ui-datepicker-div .ui-datepicker-month :selected").val();
            var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
            $(this).datepicker('setDate', new Date(year, month, 1));
        }
    });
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
    $("#tbdEmployement").append('<tr id="emprow' + (count + 1) + '" class="col-md-12 row"><td class="col-md-3"><div><label for="txtCompany' + (count + 1) + '" class="form-label">Organization:</label><input type="text" id="txtCompany' + (count + 1) + '" class="form-control" onblur="getCompany(' + (count + 1) + ')"></div></td><td class="col-md-3"><div><label for="txtDesignation' + (count + 1) + '" class="form-label">Designation:</label><input type="text" id="txtDesignation' + (count + 1) + '" class="form-control" onblur="getDesignation(' + (count + 1) + ')"></div></td><td class="col-md-2"><div><label for="txtCompanyStartDate' + (count + 1) + '" class="form-label">Start Date:</label><input type="text" id="txtCompanyStartDate' + (count + 1) + '" class="form-control" onblur="getEmploymentStartDate(' + (count + 1) + ')"></div></td><td class="col-md-2"><div><label for="txtCompanyEndDate' + (count + 1) + '" class="form-label">End Date:</label><input type="text" id="txtCompanyEndDate' + (count + 1) + '" class="form-control" onblur="getEmploymentEndDate(' + (count + 1) + ')"></div></td><td class="col-md-2"><div><br><input type="button" value="Add" id="btnoptions" style="float:left;margin-top:.5rem!important" class="btn btn-primary" onclick="addEmploymentRow()">&nbsp &nbsp<input type="button" value="Remove" class="btn btn-primary" onclick="removeEmploymentRow(' + (count + 1) + ')" style="margin-top:.5rem!important"></div></td></tr>');
    employmentInfo.push({ companyName: "", designation: "", startdate: "", enddate: "" });
    $("#employmentdata").val(JSON.stringify(educationInfo));

    $('#txtCompanyStartDate' + (count + 1)).datepicker({
        changeMonth: true,
        changeYear: true,
        showButtonPanel: true,
        dateFormat: 'M yy',
        onClose: function (dateText, inst) {
            var month = $("#ui-datepicker-div .ui-datepicker-month :selected").val();
            var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
            $(this).datepicker('setDate', new Date(year, month, 1));
        }
    });

    $('#txtCompanyEndDate' + (count + 1)).datepicker({
        changeMonth: true,
        changeYear: true,
        showButtonPanel: true,
        dateFormat: 'M yy',
        onClose: function (dateText, inst) {
            var month = $("#ui-datepicker-div .ui-datepicker-month :selected").val();
            var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
            $(this).datepicker('setDate', new Date(year, month, 1));
        }
    });
}

function removeEmploymentRow(serial) {
    employmentInfo.splice(serial - 1);
    $("#employmentdata").val(JSON.stringify(educationInfo));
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
    let startdate = $("#txtCompanyStartDate" + serial).val();
    employmentInfo[serial - 1].startdate = startdate;
    $("#employmentdata").val(JSON.stringify(employmentInfo));
}

function getEmploymentEndDate(serial) {
    let enddate = $("#txtCompanyEndDate" + serial).val();
    employmentInfo[serial - 1].enddate = enddate;
    $("#employmentdata").val(JSON.stringify(employmentInfo));
}
//***Employment details End***//

//***Project details Start***//
function addProjectRow() {
    var count = ($('#tblProject tr').length) / 2;
    $("#tbdProject").append('<tr id="projectrow' + (count + 1) + '" class="col-md-12 row"><td class="col-md-3"><div><label for="txtProjectName' + (count + 1) + '" class="form-label">Project Name:</label><input type="text" id="txtProjectName' + (count + 1) + '" class="form-control" onblur="getProjectName(' + (count + 1) + ')"></div></td><td class="col-md-3"><div><label for="txtProjectStartDate' + (count + 1) + '" class="form-label">Start Date:</label><input type="text" id="txtProjectStartDate' + (count + 1) + '" class="form-control" onblur="getProjectStartDate(' + (count + 1) + ')"></div></td><td class="col-md-3"><div><label for="txtProjectEndDate' + (count + 1) + '" class="form-label">End Date:</label><input type="text" id="txtProjectEndDate' + (count + 1) + '" class="form-control" onblur="getProjectEndDate(' + (count + 1) + ')"></div></td><td class="col-md-3"><div><br><input type="button" value="Add" id="btnoptions" style="float:left;margin-top:.5rem!important" class="btn btn-primary" onclick="addProjectRow(' + (count + 1) + ')"><input type="button" value="Remove" id="btnoptions" style="margin-top: 0.5rem !important;" class="btn btn-primary" onclick="removeProjectRow(' + (count + 1) + ')" /></div></td></tr><tr id="projectrow' + (count + 1) + '" class="col-md-12 row"><td class="col-md-4"><div><label for="txtProjectDescription' + (count + 1) + '" class="form-label">Project Description:</label><textarea class="form-control rounded-0" id="txtProjectDescription' + (count + 1) + '" onblur="getProjectDescription(' + (count + 1) + ')"></textarea></div></td><td class="col-md-4"><div><label for="txtRoles' + (count + 1) + '" class="form-label">Roles & responsibilities:</label><textarea class="form-control rounded-0" id="txtRoles' + (count + 1) + '" onblur="getRole(' + (count + 1) + ')"></textarea></div></td><td class="col-md-4"><div><label for="txtProjectTechnologies' + (count + 1) + '" class="form-label">Technologies:</label><textarea class="form-control rounded-0" id="txtProjectTechnologies' + (count + 1) + '" onblur="getprojectTechnologies(' + (count + 1) + ')"></textarea></div></td></tr>');
    projectInfo.push({ name: "", startDate: "", endDate: "", description: "", responsibilities: "", technologies: "" });
    $("#emploementdata").val(projectInfo);
    $('#txtProjectStartDate' + (count + 1)).datepicker({
        changeMonth: true,
        changeYear: true,
        showButtonPanel: true,
        dateFormat: 'M yy',
        onClose: function (dateText, inst) {
            var month = $("#ui-datepicker-div .ui-datepicker-month :selected").val();
            var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
            $(this).datepicker('setDate', new Date(year, month, 1));
        }
    });
    $('#txtProjectEndDate' + (count + 1)).datepicker({
        changeMonth: true,
        changeYear: true,
        showButtonPanel: true,
        dateFormat: 'M yy',
        onClose: function (dateText, inst) {
            var month = $("#ui-datepicker-div .ui-datepicker-month :selected").val();
            var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
            $(this).datepicker('setDate', new Date(year, month, 1));
        }
    });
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
    let startDate = $("#txtProjectStartDate" + serial).val();
    projectInfo[serial - 1].startDate = startDate;
    $("#projectdata").val(JSON.stringify(projectInfo));
}

function getProjectEndDate(serial) {
    let endDate = $("#txtProjectEndDate" + serial).val();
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
    $("#tbdCertification").append('<tr id="certificatiorow' + (count + 1) + '" class="col-md-12 row"><td class="col-md-3 mt-3"><div><label for="txtCertification' + (count + 1) + '" class="form-label">Certification Summary:</label><input type="text" id="txtCertification' + (count + 1) + '" class="form-control" onblur="getCertification(' + (count + 1) + ')"></div></td><td class="col-md-3 mt-3"><div><label for="txtIssuingAuthority' + (count + 1) + '" class="form-label">Issuing Authority:</label><input type="text" id="txtIssuingAuthority' + (count + 1) + '" class="form-control" onblur="getCertificationIssuer(' + (count + 1) + ')"></div></td><td class="col-md-2 mt-3"><div><label for="txtCertificationValidFrom' + (count + 1) + '" class="form-label">Valid From:</label><input type="text" id="txtCertificationValidFrom' + (count + 1) + '" class="form-control datepicker" onblur="getCertificationValidFrom(' + (count + 1) + ')"></div></td><td class="col-md-2 mt-3"><div><label for="txtCertificationValidThru' + (count + 1) + '" class="form-label">Valid Thru:</label><input type="text" id="txtCertificationValidThru' + (count + 1) + '" class="form-control datepicker" onblur="getCertificationValidThru(' + (count + 1) + ')"></div></td><td class="col-md-2 mt-3"><div><br><input type="button" value="Add" id="btnoptions" style="float:left;margin-top:.5rem!important" class="btn btn-primary" onclick="addCertificationRow(' + (count + 1) + ')">&nbsp &nbsp<input type="button" value="Remove" class="btn btn-primary" onclick="removeCertificationRow(' + (count + 1) + ')" style="margin-top:.5rem!important"></div></td></tr>');
    certificationInfo.push({ description: "", issuer: "", validFrom: "", validThru: "'" });
    $("#certificationdata").val(JSON.stringify(certificationInfo));

    $('#txtCertificationValidFrom' + (count + 1)).datepicker({
        changeMonth: true,
        changeYear: true,
        showButtonPanel: true,
        dateFormat: 'M yy',
        onClose: function (dateText, inst) {
            var month = $("#ui-datepicker-div .ui-datepicker-month :selected").val();
            var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
            $(this).datepicker('setDate', new Date(year, month, 1));
        }
    });

    $('#txtCertificationValidThru' + (count + 1)).datepicker({
        changeMonth: true,
        changeYear: true,
        showButtonPanel: true,
        dateFormat: 'M yy',
        onClose: function (dateText, inst) {
            var month = $("#ui-datepicker-div .ui-datepicker-month :selected").val();
            var year = $("#ui-datepicker-div .ui-datepicker-year :selected").val();
            $(this).datepicker('setDate', new Date(year, month, 1));
        }
    });
}

function removeCertificationRow(serial) {
    certificationInfo.splice(serial - 1);
    $("#certificationdata").val(JSON.stringify(certificationInfo));
    document.getElementById("emprow" + serial).remove();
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
    let from = $("#txtCertificationValidFrom" + serial).val();
    certificationInfo[serial - 1].validFrom = from;
    $("#certificationdata").val(JSON.stringify(certificationInfo));
}

function getCertificationValidThru(serial) {
    let to = $("#txtCertificationValidThru" + serial).val();
    certificationInfo[serial - 1].validThru = to;
    $("#employmentdata").val(JSON.stringify(certificationInfo));
}
//***Certification details End***//


