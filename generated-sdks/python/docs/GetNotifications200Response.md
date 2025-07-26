# GetNotifications200Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**success** | **bool** | Esito della richiesta | 
**message** | **str** | Messaggio di risposta | [optional] 
**data** | **object** | Dati della risposta | [optional] 
**notifications** | [**List[Notification]**](Notification.md) |  | [optional] 
**unread_count** | **int** | Numero notifiche non lette | [optional] 

## Example

```python
from arbiboard_sdk.models.get_notifications200_response import GetNotifications200Response

# TODO update the JSON string below
json = "{}"
# create an instance of GetNotifications200Response from a JSON string
get_notifications200_response_instance = GetNotifications200Response.from_json(json)
# print the JSON string representation of the object
print(GetNotifications200Response.to_json())

# convert the object into a dict
get_notifications200_response_dict = get_notifications200_response_instance.to_dict()
# create an instance of GetNotifications200Response from a dict
get_notifications200_response_from_dict = GetNotifications200Response.from_dict(get_notifications200_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


