const { test,expect } = require('@playwright/test');
const ExcelJs =require('exceljs');


async function writeExcelTest(searchText, replaceText, filepath)
{

const workbook =new ExcelJs.Workbook();
await workbook.xlsx.readFile(filepath)
const worksheet =workbook.getWorksheet("Sheet1");

const output=await readExcel(worksheet,searchText)

    const cell=worksheet.getCell(output.row,output.column)
    cell.value=replaceText;
    await workbook.xlsx.writeFile(filepath)
}

async function readExcel(worksheet, searchText)
{
    let output={row:-1,column:-1};
    worksheet.eachRow((row, rowNumber)=>
    {
       
        row.eachCell((cell,colNumber)=>
        {
            //console.log(cell.value)
            if (cell.value==searchText)
                {
                    output.row=rowNumber
                    output.column=colNumber
                 
                    
                }
        })
    })
    return output
}


//writeExcelTest("Mango","Rabbit","E:\\Automation\\Playwright\\ExcelJS\\exceldownloadTest.xlsx");

test("upload download excel validation", async ({page})=>
    {
        await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
        const downloadPromise=page.waitForEvent('download');
        await page.getByRole('button',{name:'Download'}).click();
        const download=await downloadPromise;
        const downloadPath="C:\\Users\\hp\\Downloads\\download.xlsx";
        await download.saveAs(downloadPath);
        await writeExcelTest("Apple","iPhone",downloadPath);
        await page.locator("#fileinput").click();
        await page.locator("#fileinput").setInputFiles("C:\\Users\\hp\\Downloads\\download.xlsx");
    })
