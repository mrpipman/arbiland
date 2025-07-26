# CalculateDutchStakes200Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**success** | **bool** | Esito della richiesta | 
**message** | **str** | Messaggio di risposta | [optional] 
**data** | **object** | Dati della risposta | [optional] 
**stakes** | [**List[CalculateDutchStakes200ResponseAllOfStakesInner]**](CalculateDutchStakes200ResponseAllOfStakesInner.md) |  | [optional] 
**total_stake** | **float** | Stake totale richiesta | [optional] 
**profit** | **float** | Profitto garantito | [optional] 
**profit_margin** | **float** | Margine di profitto percentuale | [optional] 

## Example

```python
from arbiboard_sdk.models.calculate_dutch_stakes200_response import CalculateDutchStakes200Response

# TODO update the JSON string below
json = "{}"
# create an instance of CalculateDutchStakes200Response from a JSON string
calculate_dutch_stakes200_response_instance = CalculateDutchStakes200Response.from_json(json)
# print the JSON string representation of the object
print(CalculateDutchStakes200Response.to_json())

# convert the object into a dict
calculate_dutch_stakes200_response_dict = calculate_dutch_stakes200_response_instance.to_dict()
# create an instance of CalculateDutchStakes200Response from a dict
calculate_dutch_stakes200_response_from_dict = CalculateDutchStakes200Response.from_dict(calculate_dutch_stakes200_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


