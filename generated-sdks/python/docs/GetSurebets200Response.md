# GetSurebets200Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**success** | **bool** | Esito della richiesta | 
**message** | **str** | Messaggio di risposta | [optional] 
**data** | **object** | Dati della risposta | [optional] 
**surebets** | [**List[SureBet]**](SureBet.md) |  | [optional] 
**total** | **int** | Numero totale di SureBets | [optional] 
**cache_status** | **str** | Status della cache geografica | [optional] 

## Example

```python
from arbiboard_sdk.models.get_surebets200_response import GetSurebets200Response

# TODO update the JSON string below
json = "{}"
# create an instance of GetSurebets200Response from a JSON string
get_surebets200_response_instance = GetSurebets200Response.from_json(json)
# print the JSON string representation of the object
print(GetSurebets200Response.to_json())

# convert the object into a dict
get_surebets200_response_dict = get_surebets200_response_instance.to_dict()
# create an instance of GetSurebets200Response from a dict
get_surebets200_response_from_dict = GetSurebets200Response.from_dict(get_surebets200_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


