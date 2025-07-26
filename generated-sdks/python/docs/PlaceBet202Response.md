# PlaceBet202Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**success** | **bool** |  | [optional] 
**offline** | **bool** |  | [optional] 
**message** | **str** |  | [optional] 
**queued_at** | **datetime** |  | [optional] 
**queue_size** | **int** |  | [optional] 

## Example

```python
from arbiboard_sdk.models.place_bet202_response import PlaceBet202Response

# TODO update the JSON string below
json = "{}"
# create an instance of PlaceBet202Response from a JSON string
place_bet202_response_instance = PlaceBet202Response.from_json(json)
# print the JSON string representation of the object
print(PlaceBet202Response.to_json())

# convert the object into a dict
place_bet202_response_dict = place_bet202_response_instance.to_dict()
# create an instance of PlaceBet202Response from a dict
place_bet202_response_from_dict = PlaceBet202Response.from_dict(place_bet202_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


