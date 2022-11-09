var educationInfo = [];
var projectInfo = [];
var employmentInfo = [];
$(document).ready(function () {
    $('.cropme').simpleCropper();
    $("#txtdob").datepicker();
    educationInfo.push({ discipline: "", school: "", startdate: "", enddate: "", gradetype: "", percentage: "" });
    employmentInfo.push({ company: "", designation: "", startdate: "", enddate: "" });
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

function addEmploymentRow(index) {
    var count = $('#tblEmployement tr').length;
    $("#tbdEmployement").append('<tr id="emprow' + (count + 1) + '" class="col-md-12 row"><td class="col-md-3"><div><label for="txtCompany' + (count + 1) + '" class="form-label">Organization:</label><input type="text" id="txtCompany' + (count + 1) + '" class="form-control" onblur="getCompany(' + (count + 1) + ')"></div></td><td class="col-md-3"><div><label for="txtDesignation' + (count + 1) + '" class="form-label">Designation:</label><input type="text" id="txtDesignation' + (count + 1) + '" class="form-control" onblur="getDesignation(' + (count + 1) + ')"></div></td><td class="col-md-2"><div><label for="txtCompanyStartDate' + (count + 1) + '" class="form-label">Start Date:</label><input type="text" id="txtCompanyStartDate' + (count + 1) + '" class="form-control" onblur="getEmploymentStartDate(' + (count + 1) + ')"></div></td><td class="col-md-2"><div><label for="txtCompanyEndDate' + (count + 1) + '" class="form-label">End Date:</label><input type="text" id="txtCompanyEndDate' + (count + 1) + '" class="form-control" onblur="getEmploymentEndDate(' + (count + 1) + ')"></div></td><td class="col-md-2"><div><br><input type="button" value="Add" id="btnoptions" style="float:left;margin-top:.5rem!important" class="btn btn-primary" onclick="addEmploymentRow()">&nbsp &nbsp<input type="button" value="Remove" class="btn btn-primary" onclick="removeEmploymentRow(' + (count + 1) + ')" style="margin-top:.5rem!important"></div></td></tr>');
    employmentInfo.push({ company: "", designation: "", startdate: "", enddate: "" });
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
    employmentInfo[serial - 1].company = company;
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

function addEmployment() {
    var count = ($('#tblEmployement tr').length) / 2;
    $("#tbdEmployement").append('<tr id="emprow' + (count + 1) + '" class="col-md-12 row"><td class="col-md-2"><div><label for="txtProjectName' + (count + 1) + '" class="form-label">Project Name:</label><input type="text" id="txtProjectName' + (count + 1) + '" class="form-control" onblur="getProjectName(' + (count + 1) + ')"></div></td><td class="col-md-2"><div><label for="txtDesignation' + (count + 1) + '" class="form-label">Designation:</label><input type="text" id="txtDesignation' + (count + 1) + '" class="form-control" onblur="getDesignation(' + (count + 1) + ')"></div></td><td class="col-md-3"><div><label for="txtOrganization' + (count + 1) + '" class="form-label">Organization:</label><input type="text" id="txtOrganization' + (count + 1) + '" class="form-control" onblur="getOrganization(' + (count + 1) + ')"></div></td><td class="col-md-3"><div><label for="txtTechnologies' + (count + 1) + '" class="form-label">Technologies Used:</label><input type="text" id="txtTechnologies' + (count + 1) + '" class="form-control" onblur="getTechnologiesUsed(' + (count + 1) + ')"></div></td><td class="col-md-2"><div><br /><input type="button" value="Add" id="btnoptions" class="btn btn-primary" style="float: left; margin-top: 0.5rem !important;" onclick="addEmployment(' + (count + 1) + ')"><input type="button" value="Remove" class="btn btn-primary" style="margin-top: 0.5rem !important;" onclick="removeEmployment(' + (count + 1) + ')"></div></td></tr><tr id="emprow' + (count + 1) + '" class="col-md-12 row"><td class="col-md-3"><div><label for="txtProjectDescription' + (count + 1) + '" class="form-label">Project Description:</label><input type="text" id="txtProjectDescription' + (count + 1) + '" class="form-control" onblur="getProjectDescription(' + (count + 1) + ')"></div></td><td class="col-md-3"><div><label for="txtRoles' + (count + 1) + '" class="form-label">Role:</label><input type="text" id="txtRoles' + (count + 1) + '" class="form-control" onblur="getRole(' + (count + 1) + ')"></div></td><td class="col-md-3"><div><label for="txtProjectStart' + (count + 1) + '" class="form-label">Start Date:</label><input type="text" id="txtProjectStart' + (count + 1) + '" class="form-control" onblur="getProjectStartDate(' + (count + 1) + ')"></div></td><td class="col-md-3"><div><label for="txtProjectEnd' + (count + 1) + '" class="form-label">End Date:</label><input type="text" id="txtProjectEnd' + (count + 1) + '" class="form-control" onblur="getProjectEndDate(' + (count + 1) + ')"></div></td></tr>');
    projectInfo.push({ projectName: "", designation: "", organization: "", technologies: "", projectDescription: "", role: "", projectStartDate: "", projectEndDate: "" });
    $("#emploementdata").val(projectInfo);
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

}

function removeEmployment(serial) {
    projectInfo.splice(serial - 1);
    $("#employmentdata").val(projectInfo);
    document.getElementById("emprow" + serial).remove();
    document.getElementById("emprow" + serial).remove();
}

function getProjectName(serial) {

}

//function getDesignation(serial) {

//}

function getOrganization(serial) {

}

function getTechnologiesUsed(serail) {

}

function getProjectDescription(serial) {

}

function getRole(serial) {

}

function getProjectStartDate(serial) {

}

function getProjectEndDate(serial) {

}


