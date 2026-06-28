//patent task
function processPatients(patientsList) {
    const missingDataList = [];
    const treatedImmediately = [];
    const normalTreated = [];

    patientsList.forEach(patient => {
        if (patient.hasData === false) {
            missingDataList.push(patient);
            return; 
        }
        if (patient.condition === "critical") {
            treatedImmediately.push(patient);
        } else {
            normalTreated.push(patient);
        }
    });
    normalTreated.sort((a, b) => b.severity - a.severity);
    return {
        treatedImmediately,
        normalTreated,
        missingDataList
    };
}

const patients = [
    { name: "Ahmed", severity: 3, hasData: true, condition: "normal" },
    { name: "Mohamed", severity: 5, hasData: true, condition: "critical" },
    { name: "esraa", severity: 5, hasData: true, condition: "normal" },    
    { name: "Sayed", severity: 1, hasData: false, condition: "normal" },   
    { name: "Hassan", severity: 2, hasData: true, condition: "normal" }   
];

console.log(processPatients(patients));

//Check if Array is Sorted
function checkarrsort(arr){
for(let i=0;i<arr.length-1;i++){
if (arr[i] > arr[i + 1]) {
 return false;
}
}
return true;
};
console.log(checkarrsort([1, 3, 5, 8]));

function checkdreaternum(num){
    for(i=0;i<num.length;i++){
        if(num[i]<[i+1]){
     continue
        }
    }

}
//Return Numbers Greater Than a Value
function getLargeNum(num) {
    let max = num[0]; 
    for (let i = 1; i < num.length; i++) {
         if (num[i] <= max) {
            continue;
        }
    
        max = num[i];
    }
    return max; 
}
console.log(getLargestNum([5, 12, 8, 25, 3])); 