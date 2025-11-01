import requests
import json
import time
import pandas as pd
X_API_KEY ="{API_KEY}"
PDF_PATH = r"{LOCAL_PDF_PATH}"

# Define headers
headers = {
    'x-api-key':X_API_KEY,
    "Content-Type":'application/pdf'
}

def get_upload_url():
    endpoint = "https://tmwp5w0h1c.execute-api.eu-central-1.amazonaws.com/prod/extract/upload"
    response =  requests.post(endpoint,headers=headers)
    print(response.content)
    if response.ok:
        content = json.loads(response.content.decode("utf-8"))
        upload_url = content['upload_url']
        job_id = content['job_id']
        
        return upload_url,job_id


def upload_document(upload_url,local_file_path):
    with open(local_file_path,'rb') as f:
        response = requests.put(
            upload_url,
            data=f,
            headers={"Content-Type":'application/pdf'}
        )
        if response.ok:
            print("Document uploaded")
            return
        else:
            raise Exception("Something went wrong during the upload...")


def start_extraction(job_id,schema_id):
    endpoint = 'https://tmwp5w0h1c.execute-api.eu-central-1.amazonaws.com/prod/extract/start'
    body = {
        'job_id':job_id,
        'schema_id':schema_id
    }
    
    response = requests.post(endpoint,json=body,headers=headers)

    if response.ok:

        return True
    else:
        print("Something went wrong...")
        return False
    

def check_job_status(job_id):
    endpoint = f'https://tmwp5w0h1c.execute-api.eu-central-1.amazonaws.com/prod/extract/status?job_id={job_id}'
    pool_status = True
    while pool_status:
        
        print(f"Checking status for job {job_id}")
        response = requests.get(endpoint,headers=headers)
        if response.ok:
            content = json.loads(response.content.decode("utf-8"))
            status = content['status']
            print(status)
            if status =='COMPLETED':
                pool_status=False
                output = content['output']
                cost = content['cost']
                return output,cost
            else:
                time.sleep(5)
        else:
            print("Something went wrong")
            pool_status=False
            break


def parse_output(output):

    try:
        # Strip everything except the JSON block
        start = output.index("{")
        end = output.rfind("}") + 1
        json_str = output[start:end]
        
        # Optional: print cleaned JSON string
        print("Extracted JSON:\n", json_str)
        
        # Parse the JSON
        parsed = json.loads(json_str)
        return parsed

    except (ValueError, json.JSONDecodeError) as e:
        print("Failed to parse JSON:", e)
        return None


def  convert_to_xlsx(data):
    # Convert header to a DataFrame (1 row)
    header_df = pd.DataFrame([data["header"]])

    # Convert items to a DataFrame
    items_df = pd.DataFrame(data["items"])

    # Write to Excel with multiple sheets
    with pd.ExcelWriter(r"{EXCEL_PATH}") as writer:
        header_df.to_excel(writer, sheet_name="Header", index=False)
        items_df.to_excel(writer, sheet_name="Items", index=False)

    print("Excel file 'delivery_data.xlsx' created successfully.")


def init():
    # 1. Get Upload URL
    upload_url,job_id = get_upload_url()
    print(f"Initialized job_id {job_id}")

    # 2. Upload document
    upload_document(upload_url,PDF_PATH)

    
    SCHEMA_ID = "del_note_3213123" # SCHEMA_ID can be retrieved from the Testing Hub.
    # 3. Stat extraction
    if start_extraction(job_id,SCHEMA_ID):
        # 4. Wait for response
        output,cost = check_job_status(job_id)
        print(f"Cost: {cost}")
        print(output)
        # 5. Parse output
        output = parse_output(output)
        # 6. Write to Excel (optional)
        convert_to_xlsx(output)

    else:
        print("Something went wrong while starting the job...")

init()