const area = document.getElementById("orgs");
const status = document.getElementById("status");

chrome.storage.sync.get({ extraOrgs: [] }, (v) => { area.value = v.extraOrgs.join("\n"); });

document.getElementById("save").addEventListener("click", () => {
  const extraOrgs = area.value.split(/\s+/).map((s) => s.trim()).filter(Boolean);
  chrome.storage.sync.set({ extraOrgs }, () => { status.textContent = "Saved"; });
});

document.getElementById("refresh").addEventListener("click", () => {
  chrome.storage.local.remove("orgCache", () => {
    status.textContent = "Organizations will be re-detected on the next GitHub page load";
  });
});
