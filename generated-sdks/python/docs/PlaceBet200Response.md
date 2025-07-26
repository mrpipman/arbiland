# PlaceBet200Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**success** | **bool** | Esito della richiesta | 
**message** | **str** | Messaggio di risposta | [optional] 
**data** | **object** | Dati della risposta | [optional] 
**bet_id** | **str** | ID della scommessa piazzata | [optional] 
**status** | **str** | Stato della scommessa | [optional] 
**confirmation** | **str** | Codice di conferma del bookmaker | [optional] 

## Example

```python
from arbiboard_sdk.models.place_bet200_response import PlaceBet200Response

# TODO update the JSON string below
json = "{}"
# create an instance of PlaceBet200Response from a JSON string
place_bet200_response_instance = PlaceBet200Response.from_json(json)
# print the JSON string representation of the object
print(PlaceBet200Response.to_json())

# convert the object into a dict
place_bet200_response_dict = place_bet200_response_instance.to_dict()
# create an instance of PlaceBet200Response from a dict
place_bet200_response_from_dict = PlaceBet200Response.from_dict(place_bet200_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


