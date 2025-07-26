# DutchStakes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**bankroll** | **float** | Bankroll disponibile | 
**markets** | [**List[DutchStakesMarketsInner]**](DutchStakesMarketsInner.md) | Lista dei mercati per l&#39;arbitraggio | 
**commission** | **float** | Commissione percentuale | [optional] [default to 0.01]
**slippage** | **float** | Slippage percentuale | [optional] [default to 0.005]

## Example

```python
from arbiboard_sdk.models.dutch_stakes import DutchStakes

# TODO update the JSON string below
json = "{}"
# create an instance of DutchStakes from a JSON string
dutch_stakes_instance = DutchStakes.from_json(json)
# print the JSON string representation of the object
print(DutchStakes.to_json())

# convert the object into a dict
dutch_stakes_dict = dutch_stakes_instance.to_dict()
# create an instance of DutchStakes from a dict
dutch_stakes_from_dict = DutchStakes.from_dict(dutch_stakes_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


