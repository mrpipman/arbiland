# CalculateDutchStakes200ResponseAllOfStakesInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**bookmaker** | **str** | Nome del bookmaker | 
**stake** | **float** | Importo da scommettere | 
**potential_return** | **float** | Ritorno potenziale | 

## Example

```python
from arbiboard_sdk.models.calculate_dutch_stakes200_response_all_of_stakes_inner import CalculateDutchStakes200ResponseAllOfStakesInner

# TODO update the JSON string below
json = "{}"
# create an instance of CalculateDutchStakes200ResponseAllOfStakesInner from a JSON string
calculate_dutch_stakes200_response_all_of_stakes_inner_instance = CalculateDutchStakes200ResponseAllOfStakesInner.from_json(json)
# print the JSON string representation of the object
print(CalculateDutchStakes200ResponseAllOfStakesInner.to_json())

# convert the object into a dict
calculate_dutch_stakes200_response_all_of_stakes_inner_dict = calculate_dutch_stakes200_response_all_of_stakes_inner_instance.to_dict()
# create an instance of CalculateDutchStakes200ResponseAllOfStakesInner from a dict
calculate_dutch_stakes200_response_all_of_stakes_inner_from_dict = CalculateDutchStakes200ResponseAllOfStakesInner.from_dict(calculate_dutch_stakes200_response_all_of_stakes_inner_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


