# DutchStakesMarketsInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**bookmaker** | **str** | Nome del bookmaker | 
**selection** | **str** | Selezione scommessa | 
**odds** | **float** | Quote | 

## Example

```python
from arbiboard_sdk.models.dutch_stakes_markets_inner import DutchStakesMarketsInner

# TODO update the JSON string below
json = "{}"
# create an instance of DutchStakesMarketsInner from a JSON string
dutch_stakes_markets_inner_instance = DutchStakesMarketsInner.from_json(json)
# print the JSON string representation of the object
print(DutchStakesMarketsInner.to_json())

# convert the object into a dict
dutch_stakes_markets_inner_dict = dutch_stakes_markets_inner_instance.to_dict()
# create an instance of DutchStakesMarketsInner from a dict
dutch_stakes_markets_inner_from_dict = DutchStakesMarketsInner.from_dict(dutch_stakes_markets_inner_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


