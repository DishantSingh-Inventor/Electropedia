document.addEventListener("DOMContentLoaded", function() {
    initProtocolsPage();
});

function initProtocolsPage() {
    var container = document.getElementById("protocols-container");
    var compareTableBody = document.getElementById("protocols-compare-table-body");

    if (compareTableBody) {
        renderProtocolComparisonMatrix(compareTableBody);
    }

    if (container) {
        renderProtocolDetails(container);
    }

    if (window.location.hash) {
        var target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(function() {
                target.scrollIntoView({ behavior: "smooth" });
            }, 100);
        }
    }
}

function renderProtocolComparisonMatrix(tbody) {
    var list = HARDWARE_DATA.protocols;
    var rows = "";

    for (var i = 0; i < list.length; i++) {
        var p = list[i];
        var shortName = p.name.split(" ")[0];
        rows += '<tr>' +
          '<td style="font-weight: 600;">' + escapeHtml(shortName) + '</td>' +
          '<td>' + escapeHtml(p.wires) + '</td>' +   
          '<td>' + escapeHtml(p.maxSpeed) + '</td>' +    
          '<td>' + escapeHtml(p.summary) + '</td>' +
          '</tr>';
    }
    tbody.innerHTML = rows;
}